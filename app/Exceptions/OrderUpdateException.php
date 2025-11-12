<?php

declare(strict_types=1);

namespace App\Exceptions;

use Exception;
use Throwable;

class OrderUpdateException extends Exception
{
    public function __construct(string $operation, ?Throwable $previous = null)
    {
        $message = "Failed to {$operation} order.";
        parent::__construct($message, 0, $previous);
    }

    public static function failedToCancel(?Throwable $previous = null): self
    {
        return new self('cancel', $previous);
    }

    public static function failedToConfirm(?Throwable $previous = null): self
    {
        return new self('confirm', $previous);
    }

    public static function failedToShip(?Throwable $previous = null): self
    {
        return new self('mark as shipped', $previous);
    }

    public static function failedToComplete(?Throwable $previous = null): self
    {
        return new self('mark as completed', $previous);
    }
}
