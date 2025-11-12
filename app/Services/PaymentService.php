<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\OrderStatus;
use App\Models\Coupon;
use App\Models\Order;
use App\Notifications\NewOrderNotification;
use App\Notifications\OrderNotification;
use App\Services\Contracts\PaymentServiceInterface;
use App\Services\Contracts\OrderServiceInterface;
use Exception;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\Log;
use Stripe\Checkout\Session as StripeCheckoutSession;
use Stripe\Exception\ApiErrorException;
use Stripe\Stripe;
use Throwable;


final class PaymentService implements PaymentServiceInterface
{
    // Removed constructor dependencies to avoid circular dependency
    // We'll resolve these services when needed using app() helper

    /**
     * Create a payment session for an order
     *
     * @param Order $order The order to create a payment session for
     * @return StripeCheckoutSession The payment session
     * @throws Exception
     * @throws ApiErrorException
     */
    public function createPaymentSession(Order $order): StripeCheckoutSession
    {
        try {
            Stripe::setApiKey(config('cashier.secret'));
            $customer = $order->user->createOrGetStripeCustomer();

            if ($order->stripeSession) {
                return $order->stripeSession;
            }

            $lineItems = $this->buildLineItems($order);
            $sessionData = $this->buildSessionData($order, $customer, $lineItems, true);

            $session = StripeCheckoutSession::create($sessionData);
            $order->meta('stripe_session_id', $session->id);

            return $session;
        } catch (ApiErrorException $e) {
            Log::error('Stripe API error creating payment session: ' . $e->getMessage(), [
                'order_id' => $order->id,
                'error_code' => $e->getStripeCode()
            ]);
            throw $e;
        } catch (Exception $e) {
            Log::error('Error creating payment session: ' . $e->getMessage(), ['order_id' => $order->id]);
            throw new Exception('Failed to create payment session: ' . $e->getMessage(), $e->getCode(), $e);
        }
    }

    /**
     * Create a digital payment session for an order
     *
     * @param Order $order The order to create a payment session for
     * @throws ApiErrorException
     * @return StripeCheckoutSession The payment session
     */
    public function createDigitalPaymentSession(Order $order): StripeCheckoutSession
    {
        try {
            Stripe::setApiKey(config('cashier.secret'));
            $customer = $order->user->createOrGetStripeCustomer();

            if ($order->stripeSession) {
                return $order->stripeSession;
            }

            $lineItems = $this->buildDigitalLineItems($order);
            $sessionData = $this->buildSessionData($order, $customer, $lineItems, false);

            $session = StripeCheckoutSession::create($sessionData);
            $order->meta('stripe_session_id', $session->id);

            return $session;
        } catch (ApiErrorException $e) {
            Log::error('Stripe API error creating digital payment session: ' . $e->getMessage(), [
                'order_id' => $order->id,
                'error_code' => $e->getStripeCode()
            ]);
            throw $e;
        } catch (Exception $e) {
            Log::error('Error creating digital payment session: ' . $e->getMessage(), ['order_id' => $order->id]);
            throw $e;
        }
    }

    /**
     * Process a successful payment
     *
     * @throws Throwable
     */
    public function processSuccessfulPayment(Order $order, StripeCheckoutSession $session, OrderServiceInterface $orderService): void
    {
        $this->updateOrderFromSession($order, $session);

        $orderService->finalizeOrderAfterPayment($order);
        $order->notify(new NewOrderNotification());
        $order->notify(new OrderNotification());

        Log::info('Payment processed successfully via redirect', ['order_id' => $order->id]);
    }

    /**
     * Handle a canceled payment
     *
     * @param string $orderToken
     * @return Order Success status
     * @throws ModelNotFoundException<Order>
     */
    public function handleCanceledPayment(string $orderToken): Order
    {
        $order = Order::where('uuid', $orderToken)->firstOrFail();

        Log::info('Payment canceled successfully', ['order_id' => $order->id]);
        return $order;
    }


    /**
     * Update customer shipping information
     */
    private function updateCustomerShipping($customer, Order $order): void
    {
        $customer->update($customer->id, [
            'shipping' => [
                'name' => $order->user->stripeName(),
                'phone' => $order->user->stripePhone(),
                'address' => $order->user->stripeAddress()
            ]
        ]);
    }

    /**
     * Build line items for regular orders
     */
    private function buildLineItems(Order $order): array
    {
        $lineItems = [];

        foreach ($order->ordersItems as $item) {
            $finalPrice = $item->price - $item->discount;
            $productName = $this->buildProductName($item);

            $lineItems[] = [
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => $productName,
                    ],
                    'unit_amount' => ceil(max(50, $finalPrice * 100)),
                ],
                'quantity' => $item->qty,
            ];
        }

        return $this->applyDiscountsToLineItems($order, $lineItems);
    }

    /**
     * Build line items for digital orders
     */
    private function buildDigitalLineItems(Order $order): array
    {
        $lineItems = [];

        foreach ($order->ordersItems as $item) {
            $finalPrice = $item->price - $item->discount;

            $lineItems[] = [
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => $item->product->name . ' (Digital Download)',
                    ],
                    'unit_amount' => ceil(max(50, $finalPrice * 100)),
                ],
                'quantity' => $item->qty,
            ];
        }

        return $this->applyDiscountsToLineItems($order, $lineItems, true);
    }

    /**
     * Build product name with options
     */
    private function buildProductName($item): string
    {
        $productName = $item->product->name;

        if (!empty($item->options)) {
            $optionsText = collect($item->options)->map(function ($value, $key) {
                return "$key: $value";
            })->implode(', ');
            $productName .= " ($optionsText)";
        }

        return $productName;
    }

    /**
     * Apply discounts to line items and show subscription benefits
     */
    private function applyDiscountsToLineItems(Order $order, array $lineItems, bool $isDigital = false): array
    {
        $discounts = [];

        if ($order->coupon_id && $order->discount > 0) {
            $coupon = Coupon::find($order->coupon_id);
            if ($coupon) {
                $discounts[] = "Coupon: $coupon->code";
            }
        }

        // Add subscription discount
        if ($order->subscription_discount_percent > 0) {
            $discounts[] = "Subscription Benefit: $order->subscription_discount_percent% off";
        }

        if ($order->subscription_digital_downloads_applied > 0) {
            $discounts[] = "Subscription Benefit: Free Digital Download";
        }

        if ($discounts !== []) {
            $discountText = implode(' + ', $discounts);
            $orderType = $isDigital ? 'Digital Order' : 'Order';

            return [[
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => "$orderType Total (Discounts Applied: $discountText)",
                        'description' => "Original: $" . number_format($order->total + $order->discount, 2) . " | Total Saved: $" . number_format($order->discount, 2),
                    ],
                    'unit_amount' => max(0, $order->total * 100),
                ],
                'quantity' => 1,
            ]];
        }

        return $lineItems;
    }

    /**
     * Build session data for Stripe checkout
     */
    private function buildSessionData(Order $order, $customer, array $lineItems, bool $includeShipping): array
    {
        $sessionData = [
            'line_items' => $lineItems,
            'mode' => 'payment',
            'billing_address_collection' => 'auto',
            'automatic_tax' => [
                'enabled' => true,
            ],
//            'saved_payment_method_options' => [
//                'allow_redisplay_filters' => 'always',
//                'payment_method_save' => 'enabled'
//            ],
            'success_url' => route('checkout.success') . '?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => route('checkout.canceled') . '?order_token=' . $order->uuid,
            'metadata' => [
                'order_uuid' => $order->uuid,
                'original_total' => $order->total + $order->discount,
                'discount_applied' => $order->discount,
                'coupon_code' => $order->coupon_id ? Coupon::find($order->coupon_id)?->code : null,
                'subscription_discount' => $order->subscription_discount_percent ?? 0,
            ]
        ];

        if ($includeShipping) {
        } else {
            $sessionData['metadata']['product_type'] = 'digital';
        }

        return $sessionData;
    }

    /**
     * Update order from Stripe session data
     * @throws Exception
     */
    private function updateOrderFromSession(Order $order, StripeCheckoutSession $stripeSession): void
    {
        $invoice = $stripeSession->total_details;
        if (!$invoice) {
            throw new Exception("No Total Details in session");
        }

        $order->update([
            'status' => OrderStatus::Processing->value,
            'vat' => ($invoice->amount_tax ?? 0) / 100,
            'shipping' => ($invoice->amount_shipping ?? 0) / 100,
            'total' => $stripeSession->amount_total / 100
        ]);
    }


}
