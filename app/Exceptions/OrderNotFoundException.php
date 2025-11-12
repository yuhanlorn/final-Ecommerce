<?php

declare(strict_types=1);

namespace App\Exceptions;

use Exception;

class OrderNotFoundException extends Exception
{
    public function __construct(string $identifier = '')
    {
        $message = $identifier !== '' && $identifier !== '0' 
            ? "Order with identifier '{$identifier}' not found."
            : "Order not found.";
            
        parent::__construct($message);
    }
}
