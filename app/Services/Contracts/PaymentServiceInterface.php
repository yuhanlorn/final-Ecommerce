<?php

declare(strict_types=1);

namespace App\Services\Contracts;

use App\Models\Order;
use App\Services\OrderService;
use App\Services\PaymentService;
use Exception;
use Illuminate\Container\Attributes\Bind;
use Illuminate\Container\Attributes\Singleton;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Stripe\Checkout\Session as StripeCheckoutSession;
use Stripe\Exception\ApiErrorException;
use Throwable;

#[Bind(PaymentService::class)]
interface PaymentServiceInterface
{
    /**
     * @throws ApiErrorException
     */
    public function createPaymentSession(Order $order): StripeCheckoutSession;

    /**
     * @throws ApiErrorException
     */
    public function createDigitalPaymentSession(Order $order): StripeCheckoutSession;

    /**
     * @throws Throwable
     */
    public function processSuccessfulPayment(Order $order, StripeCheckoutSession $session, OrderServiceInterface $orderService): void;

    /**
     * @throws ModelNotFoundException<Order>
     */
    public function handleCanceledPayment(string $orderToken): Order;
}
