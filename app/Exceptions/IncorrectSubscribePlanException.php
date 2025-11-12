<?php

declare(strict_types=1);

namespace App\Exceptions;

use Exception;
use Symfony\Component\HttpKernel\Exception\HttpException;

class IncorrectSubscribePlanException extends HttpException
{
    public function __construct(string $message = 'Incorrect subscribe plan')
    {
        parent::__construct(400, $message);
    }
}
