<?php

declare(strict_types=1);

namespace App\Services\Contracts;

use App\Data\CheckoutData;
use App\Enums\OrderStatus;
use App\Exceptions\DraftOrderAlreadyExistException;
use App\Exceptions\EmptyCartException;
use App\Exceptions\OrderNotFoundException;
use App\Models\Order;
use App\Exceptions\OrderStatusException;
use App\Exceptions\OrderUpdateException;
use App\Models\Product;
use App\Services\OrderService;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Container\Attributes\Bind;
use Illuminate\Container\Attributes\Singleton;
use Stripe\Checkout\Session;
use Stripe\Exception\ApiErrorException;
use Throwable;

#[Bind(OrderService::class)]
interface OrderServiceInterface
{
    public function findDraftByToken(string $token): ?Order;

    /**
     * @throws OrderNotFoundException
     */
    public function findBySession(Session $sessionId): Order;

    /**
     * @throws EmptyCartException|Throwable|DraftOrderAlreadyExistException
     */
    public function createPreOrderFromCart(): Order;


    /**
     * @throws ApiErrorException | Throwable
     */
    public function processOrder(CheckoutData $data, Order $order): Session;

    public function delete(Order $order): void;
    public function finalizeOrderAfterPayment(Order $order);

    public function recalculateTotal(Order $order): void;
    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     * @throws OrderUpdateException
     */
    public function cancelOrder(Order $order, ?string $note = null): bool;

    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     * @throws OrderUpdateException
     */
    public function confirmOrder(Order $order, ?string $note): bool;

    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     * @throws OrderUpdateException
     */
    public function markAsShipped(Order $order, ?string $note): bool;

    /**
     * @throws AuthorizationException
     * @throws OrderStatusException
     * @throws OrderUpdateException
     */
    public function markAsCompleted(Order $order, ?string $note): bool;

    public function createOrderLog(Order $order, OrderStatus $status, string $note): void;

}
