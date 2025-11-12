<?php

declare(strict_types=1);

namespace App\Helpers;

use Illuminate\Support\Facades\Session;

class FlashHelper
{
    /**
     * Flash a success message to the session
     * 
     * @param string $message
     * @return void
     */
    public static function success(string $message): void
    {
        Session::flash('success', $message);
    }

    /**
     * Flash an error message to the session
     * 
     * @param string $message
     * @return void
     */
    public static function error(string $message): void
    {
        Session::flash('error', $message);
    }

    /**
     * Flash a warning message to the session
     * 
     * @param string $message
     * @return void
     */
    public static function warning(string $message): void
    {
        Session::flash('warning', $message);
    }

    /**
     * Flash an info message to the session
     * 
     * @param string $message
     * @return void
     */
    public static function info(string $message): void
    {
        Session::flash('info', $message);
    }

    /**
     * Flash a message of any type to the session
     * 
     * @param string $type The message type (success, error, warning, info)
     * @param string $message The message content
     * @return void
     */
    public static function message(string $type, string $message): void
    {
        Session::flash($type, $message);
    }
}
