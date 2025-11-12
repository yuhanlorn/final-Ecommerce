<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\CouponDiscountType;
use App\Exceptions\DraftOrderAlreadyExistException;
use App\Exceptions\EmptyCartException;
use App\Exceptions\OrderNotFoundException;
use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\OrdersItem;
use App\Notifications\DigitalOrderCompleteNotification;
use App\Services\Contracts\OrderServiceInterface;
use App\Services\Contracts\PaymentServiceInterface;
use App\Services\Contracts\ProductServiceInterface;
use App\Services\Contracts\SubscriptionServiceInterface;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;
use Stripe\Checkout\Session;
use Stripe\Checkout\Session as StripeCheckoutSession;
use Stripe\Exception\ApiErrorException;
use App\Data\CheckoutData;
use App\Data\ProductData;
use App\Enums\OrderStatus;
use App\Models\OrderLog;
use App\Events\OrderCompleted;
use App\Models\Product;
use App\Exceptions\OrderStatusException;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Gate;
use Throwable;
use Exception;

class OrderService implements OrderServiceInterface
{

    protected PaymentService $paymentService;
    protected ProductService $productService;

    public function __construct(
        PaymentService $paymentService,
        ProductService $productService
    ) {
        $this->paymentService = $paymentService;
        $this->productService = $productService;
    }


    /**
     * @throws OrderNotFoundException
     */
    public function findBySession(StripeCheckoutSession $stripeSession): Order
    {
        $orderUuid = $stripeSession->metadata->order_uuid ?? null;
        if (!$orderUuid) {
            throw new \RuntimeException('Order reference not found in session metadata');
        }

        $order = Order::where('uuid', $orderUuid)->first();
        if (!$order) {
            throw new OrderNotFoundException();
        }
        return $order;
    }


    /**
     * Create a pre-order from cart items (without clearing cart yet)
     * @throws Throwable|EmptyCartException
     */
    public function createPreOrderFromCart(): Order
    {

        return DB::transaction(function () {
            $cartItems = Cart::query()
                ->when(Auth::check(), function ($query) {
                    return $query->where('user_id', Auth::id());
                })
                ->when(!Auth::check(), function ($query) {
                    return $query->where('session_id', getCurrentSession());
                })
                ->with('product')
                ->get();

            if ($cartItems->isEmpty()) {
                throw new EmptyCartException('Cart is empty');
            }

            $order = Order::create([
                'user_id' => Auth::id(),
                'uuid' => Str::uuid(),
                'status' => OrderStatus::Draft->value,
                'shipping' => 0,
                'total' => 0,
            ]);


            foreach ($cartItems as $cartItem) {
                $itemDiscount = $this->productService->calculateItemDiscount($cartItem);

                $order->ordersItems()->create([
                    'product_id' => $cartItem->product_id,
                    'qty' => $cartItem->qty,
                    'price' => $cartItem->price,
                    'discount' => $itemDiscount,
                    'total' => ($cartItem->price - $itemDiscount) * $cartItem->qty,
                    'options' => $cartItem->options,
                    'is_digital_download' => $cartItem->product->is_digital ?? false,
                ]);

                $cartItem->delete();
            }

            return $order;
        });
    }

    public function delete(Order $order): void
    {
        $order->ordersItems()->delete();
        $order->delete();
    }

    /**
     * Finalize order after successful payment (clear cart, mark coupons as used, update status)
     *
     * @param Order $order The order to finalize after payment
     * @throws Throwable
     */
    public function finalizeOrderAfterPayment(Order $order)
    {
        DB::transaction(function () use ($order) {
            Cart::query()
                ->when(Auth::check(), function ($query) {
                    return $query->where('user_id', Auth::id());
                })
                ->when(!Auth::check(), function ($query) {
                    return $query->where('session_id', getCurrentSession());
                })
                ->delete();

            if ($order->coupon_id) {
                $coupon = Coupon::find($order->coupon_id);
                $coupon?->increment('is_used');
            }

            $order->update(['status' => OrderStatus::Processing->value]);
        });
    }

    /**
     * Process an order for checkout
     *
     * @param CheckoutData $data The checkout data
     * @param Order $order The pre-order to process
     * @return Session
     *
     * @throws ApiErrorException | Throwable
     */
    public function processOrder(CheckoutData $data, Order $order): Session
    {
        return DB::transaction(function () use ($order, $data) {
            $order->update(['status' => OrderStatus::Draft->value]);

            if ($data->address_id !== 0) {
                $order->address_id = $data->address_id;
                $order->save();
            }

            $this->recalculateTotal($order);

            return $this->paymentService->createPaymentSession($order);
        });
    }

    /**
     * Recalculate order total after applying discounts, coupons, etc.
     *
     * @param Order $order The order to recalculate
     * @return void
     */
    public function recalculateTotal(Order $order): void
    {
        $discountMeta = [
            'item_discounts' => [],
            'coupon' => null,
            'subscription' => null
        ];

        $orderItems = $order->ordersItems;

        $itemDiscountedSubtotal = $orderItems->sum(function (OrdersItem $item) {
            return max(0, ($item->price * $item->qty) - ($item->discount * $item->qty));
        });

        $itemDiscounts = 0;
        foreach ($orderItems as $item) {
            $amount = $item->discount * $item->qty;
            if ($amount > 0) {
                $discountMeta['item_discounts'][] = [
                    'item_id' => $item->id,
                    'amount' => $amount
                ];
                $itemDiscounts += $amount;
            }
        }

        $couponDiscount = 0;
        if ($coupon = $order->coupon) {
            $couponDiscount = when(
                $coupon->type === CouponDiscountType::PERCENTAGE,
                fn() => $itemDiscountedSubtotal * ($coupon->amount / 100),
                fn() => min($coupon->amount, $itemDiscountedSubtotal)
            );

            $discountMeta['coupon'] = [
                'code' => $coupon->code,
                'type' => $coupon->type,
                'rate' => $coupon->type === 'percentage' ? $coupon->amount : null,
                'amount' => $couponDiscount
            ];
        }

        $totalDiscount = $itemDiscounts + $couponDiscount ;
        $finalSubtotal = max(0, $itemDiscountedSubtotal - $couponDiscount);

        $order->discount = $totalDiscount;
        $order->vat = 0;
        $order->shipping = $order->shipping_cost ?? 0;
        $order->total = $finalSubtotal + $order->shipping;

        $order->save();

        foreach ($orderItems as $item) {
            $item->total = max(0, ($item->price * $item->qty) - ($item->discount * $item->qty));
            $item->save();
        }
    }

    /**
     * Find a draft order by its token
     *
     * @param string $token The order token/UUID
     * @return Order|null
     */
    public function findDraftByToken(string $token): ?Order
    {
        return Order::where('uuid', $token)
//            ->where('status', OrderStatus::Draft->value)
            ->first();
    }

    /**
     * Get an order by its UUID
     *
     * @param string $uuid The order UUID
     * @return Order|null
     */
    public function getByUuid(string $uuid): ?Order
    {
        return Order::where('uuid', $uuid)->first();
    }

    /**
     * Get orders for the current authenticated user
     *
     * @param int $perPage The number of orders per page
     * @return LengthAwarePaginator
     */
    public function getCurrentUserOrders(int $perPage = 10): LengthAwarePaginator
    {
        return Order::where('user_id', Auth::id())
            ->where('status', '!=', OrderStatus::Draft->value)
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }
    /**
     * Cancel an order
     *
     * @param Order $order The order to cancel
     * @param string|null $note The cancellation reason
     * @return bool
     *
     * @throws AuthorizationException
     * @throws OrderStatusException
     */
    public function cancelOrder(Order $order, ?string $note = null): bool
    {
        Gate::authorize('cancel', $order);

        // Check if order can be cancelled
        if (in_array($order->status, [
            OrderStatus::Completed,
            OrderStatus::Cancelled,
        ])) {
            throw new OrderStatusException(
                $order->status,
                OrderStatus::Cancelled
            );
        }

        $order->update(['status' => OrderStatus::Cancelled]);

        $note = $note ?? 'Order cancelled by: '.Auth::user()->name;
        $this->createOrderLog($order, OrderStatus::Cancelled, $note);

        return true;
    }


    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     */
    public function confirmOrder(Order $order, ?string $note): bool
    {
        Gate::authorize('confirm', $order);

        // Check if order can be confirmed
        if ($order->status != OrderStatus::Processing) {
            throw new OrderStatusException(
                $order->status,
                OrderStatus::Processing
            );
        }

        $hasDigitalProducts = $order->ordersItems()->where('is_digital_download', true)->exists();

        // For physical products, go to awaiting shipment
        $newStatus = $hasDigitalProducts ? OrderStatus::Completed : OrderStatus::AwaitingShipment;

        $order->update(['is_approved' => 1, 'status' => $newStatus]);

        $note = $note ?? $hasDigitalProducts
            ? 'Digital order confirmed and download link sent by: '.Auth::user()->name
            : 'Order has been Confirmed by: '.Auth::user()->name.' and Total: '.number_format($order->total, 2);

        $this->createOrderLog($order, $newStatus, $note);

        event(new OrderCompleted($order));

        if ($hasDigitalProducts) {
            $order->notify(new DigitalOrderCompleteNotification());
        }

        return true;
    }

    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     */
    public function markAsShipped(Order $order, ?string $note): bool
    {
        Gate::authorize('markAsShipped', $order);

        // Check if order can be marked as shipped
        if ($order->status !== OrderStatus::AwaitingShipment) {
            throw new OrderStatusException(
                $order->status,
                OrderStatus::Shipped
            );
        }

        $order->update(['status' => OrderStatus::Shipped]);
        $this->createOrderLog($order, OrderStatus::Shipped, $note ?? 'Order marked as shipped by: '.Auth::user()->name);

        return true;
    }

     /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     */
    public function markAsCompleted(Order $order, ?string $note): bool
    {
        Gate::authorize('markAsCompleted', $order);

        // Check if order can be marked as completed
        if ($order->status != OrderStatus::Shipped) {
            throw new OrderStatusException(
                $order->status,
                OrderStatus::Completed
            );
        }

        $order->update(['status' => OrderStatus::Completed]);
        $this->createOrderLog($order, OrderStatus::Completed, $note ?? 'Order marked as completed by: '.Auth::user()->name);

        // Dispatch the OrderCompleted event
        event(new OrderCompleted($order));

        return true;
    }


    public function createOrderLog(Order $order, OrderStatus $status, string $note): void
    {
        $customerMessage = $this->getCustomerNotificationMessage($status);

        $orderLog = new OrderLog;
        $orderLog->user_id = Auth::user()->id;
        $orderLog->order_id = $order->id;
        $orderLog->status = $status->value;
        $orderLog->is_closed = true;
        $orderLog->note = $note;
        $orderLog->customer_message = $customerMessage;
        $orderLog->save();
    }

    /**
     * Get customer notification message based on order status
     */
    private function getCustomerNotificationMessage(OrderStatus $status): string
    {
        return match ($status) {
            OrderStatus::AwaitingShipment => "Your order is ready for shipment.",
            OrderStatus::Shipped => "Great news! Your order has been shipped. You should receive it within couple days.",
            OrderStatus::Completed => "Your order has been completed successfully. Thank you for your business!",
            OrderStatus::Cancelled => "Your order has been cancelled. If you have any questions, please contact us.",
            OrderStatus::Processing => "Your order is now being processed. We'll keep you updated on its progress.",
            default => "Your order status has been updated to: " . $status->getLabel() . ".",
        };
    }
}
