<?php

declare(strict_types=1);

namespace App\Notifications;

use App\Mail\OrderCompletedMailable;
use App\Models\Order;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Mail;

class DigitalOrderCompleteNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
    )
    {
    }

    public function via(): array
    {
        return ['mail'];
    }

    public function toMail(Order $notifiable): Mailable
    {
        return (new OrderCompletedMailable($notifiable))
            ->to($notifiable->user->email);
    }

    public function toArray(): array
    {
        return [];
    }
}
