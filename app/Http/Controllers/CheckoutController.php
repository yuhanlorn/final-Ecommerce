<?php

namespace App\Http\Controllers;

use App\Data\AddressData;
use App\Data\CheckoutData;
use App\Data\OrderData;
use App\Enums\OrderStatus;
use App\Exceptions\DraftOrderAlreadyExistException;
use App\Exceptions\EmptyCartException;
use App\Exceptions\OrderNotFoundException;
use App\Helpers\FlashHelper;
use App\Models\Cart;
use App\Models\Order;
use App\Models\Coupon;
use App\Services\OrderService;
use App\Services\PaymentService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;
use App\Models\Address;
use Carbon\Carbon;
use Stripe\Checkout\Session as StripeCheckoutSession;
use Stripe\Exception\ApiErrorException;
use Stripe\Stripe;
use Throwable;

class CheckoutController extends Controller
{
    public function __construct(
        public OrderService $orderService,
        public PaymentService $paymentService
    ){}

    /**
     * Create a new order from cart items
     *
     * @return \Symfony\Component\HttpFoundation\Response
     */
    public function process()
    {
        try {
            $order = $this->orderService->createPreOrderFromCart();
            return Inertia::location(route('artworks.checkout', $order->uuid));
        }  catch (EmptyCartException) {
            FlashHelper::warning('Cart is empty');
            return Inertia::location(route('home'));
        }
    }

    public function index(Request $request, $token)
    {
        $order = Order::where('uuid', $token)
//            ->where('status', OrderStatus::Draft->value)
            ->when(Auth::check(), function ($query) {
                return $query->where('user_id', Auth::id());
            })
            ->when(!Auth::check(), function ($query) {
                return $query->where('session_id', getCurrentSession());
            })
            ->with(['ordersItems.product', 'coupon'])
            ->first();
        if (! $order) {
            abort(404);
        }
        $orderItems = $order->ordersItems;
        foreach ($orderItems as $item) {
            $item->product->append('feature_image');
        }
        $order->ordersItems = $orderItems;
        $address = AddressData::collect(Address::where('user_id', Auth::id())->get());

        return Inertia::render('checkout/index', [
            'order' => $order,
            'token' => $token,
            'address' => $address,
        ]);
    }

    /**
     * Process an order for checkout
     *
     * @param CheckoutData $checkoutData
     * @return RedirectResponse|\Symfony\Component\HttpFoundation\Response
     */
    public function orderProcess(CheckoutData $checkoutData)
    {
        try {
            $order = $this->orderService->findDraftByToken($checkoutData->token);

            if (!$order instanceof Order) {
                throw new OrderNotFoundException();
            }

            $session = $this->orderService->processOrder($checkoutData, $order);
            return Inertia::location($session->url);
        } catch (ApiErrorException $e) {
            report($e);
            throw $e;
            FlashHelper::error('Failed to create payment session.');
            return back();
        }
    }

    public function applyCoupon(Request $request)
    {
        $request->validate([
            'coupon' => 'required|exists:coupons,code',
            'token' => 'required'
        ]);

        try {
            $coupon = Coupon::where('code', $request->coupon)->first();

            // Check if coupon is active
            if (!$coupon->is_activated) {
                return back()->with('error', 'This coupon is not active');
            }

            // Check if coupon is expired
            if ($coupon->is_limited && $coupon->end_at && Carbon::now()->isAfter($coupon->end_at)) {
                return back()->with('error', 'This coupon has expired');
            }

            // Check if coupon has reached usage limit
            if ($coupon->use_limit && $coupon->is_used >= $coupon->use_limit) {
                return back()->with('error', 'This coupon has reached its usage limit');
            }

            // Get cart total or existing order total
            $total = 0;
            $order = Order::where('uuid', $request->token)
                ->where('status', Order::DRAFT_STATUS)
                ->when(Auth::check(), function ($query) {
                    return $query->where('user_id', Auth::id());
                })
                ->when(!Auth::check(), function ($query) {
                    return $query->where('session_id', getCurrentSession());
                })
                ->first();

            if ($order) {
                $total = $order->total;
            } else {
                // If no order exists yet, return an error
                return back()->with('error', 'Order not found');
            }

            // Check if the order meets minimum amount requirement
            if ($coupon->order_total_limit && $total < $coupon->order_total_limit) {
                return back()->with('error', "This coupon requires a minimum order of $" . number_format($coupon->order_total_limit, 2));
            }

            // Calculate discount
            $discount = 0;
            if ($coupon->type === 'fixed') {
                $discount = min($coupon->amount, $total); // Don't discount more than the total
            } else if ($coupon->type === 'percentage') {
                $discount = ($total * $coupon->amount) / 100;
            }

            // Apply coupon to order
            $order->coupon_id = $coupon->id;
            $order->discount = $discount;
            $order->save();

            return back()->with('success', 'Coupon applied successfully');

        } catch (\Throwable $e) {
            report($e);
            return back()->with('error', 'Error applying coupon: ' . $e->getMessage());
        }
    }

    public function removeCoupon(Request $request)
    {
        $request->validate([
            'token' => 'required'
        ]);

        $order = Order::where('uuid', $request->token)
            ->where('status', Order::DRAFT_STATUS)
            ->when(Auth::check(), function ($query) {
                return $query->where('user_id', Auth::id());
            })
            ->first();

        if (!$order) {
            return back()->with('error', 'Order not found');
        }

        $order->coupon_id = null;
        $order->discount = 0;
        $order->save();

        return back()->with('success', 'Coupon removed successfully');
    }

    /**
     * Handle successful payment
     *
     * @param Request $request
     * @return \Symfony\Component\HttpFoundation\Response
     */
    public function success(Request $request)
    {
        $sessionId = $request->get('session_id');

        if (!$sessionId) {
            FlashHelper::error('No payment session found');
            return redirect()->route('home');
        }

        try {
            Stripe::setApiKey(config('cashier.secret'));
            $stripeSession = StripeCheckoutSession::retrieve($sessionId);

            $order = $this->orderService->findBySession($stripeSession);

            $this->paymentService->processSuccessfulPayment($order, $stripeSession, $this->orderService);

            FlashHelper::success('Your payment was successful! Your order has been placed.');
            return redirect()->route('checkout.thank-you', $order->uuid);
        } catch (Throwable $e) {
            report($e);
            throw $e;
            FlashHelper::error('An error occurred while processing your payment');
            return redirect()->route('home');
        }
    }

    /**
     * Handle canceled payment
     *
     * @param Request $request
     * @return Response
     */
    public function canceled(Request $request)
    {
        $orderToken = $request->get('order_token');

        try {
            $order = $this->paymentService->handleCanceledPayment($orderToken);

            return Inertia::location(route('checkout', $order->uuid));
        } catch (Exception) {
            FlashHelper::error('An error occurred while processing your payment cancellation');
            return Inertia::location(route('home'));
        }
    }

    public function thankYou(string $token)
    {
        $order = Order::where('uuid', $token)
//            ->where('status', OrderStatus::Processing->value)
            ->first();

        return Inertia::render('checkout/ThankYou', [
            'order' => OrderData::fromModel($order),
        ]);
    }
}
