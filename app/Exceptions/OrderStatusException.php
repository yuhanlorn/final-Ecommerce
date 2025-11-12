<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Enums\OrderStatus;
use Exception;

class OrderStatusException extends Exception
{
    public function __construct(OrderStatus $currentStatus, OrderStatus $targetStatus)
    {
        $message = "Cannot change order status from '{$currentStatus->getLabel()}' to '{$targetStatus->getLabel()}'.";
        parent::__construct($message);
    }

    public static function invalidTransition(string $currentStatus, string $targetStatus): self
    {
        $current = OrderStatus::tryFrom($currentStatus) ?? OrderStatus::Draft;
        $target = OrderStatus::tryFrom($targetStatus) ?? OrderStatus::Draft;
        
        return new self($current, $target);
    }
}
