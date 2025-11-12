<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderNotification extends Notification
{
    public function __construct()
    {
    }

    public function via($notifiable): array
    {
        return ['mail'];
    }

    public function toMail(Order $notifiable): MailMessage
    {
        $orderNumber = str("{$notifiable->id}")->padLeft(5, '0');

        $mail = (new MailMessage)
            ->subject("Order Confirmation #ORDER-{$orderNumber}")
            ->greeting('Thank you for your order!')
            ->line('We have received your order and it is now being processed.')
            ->line('Order Details:')
            ->line('Order ID: #ORDER-' . $orderNumber)
            ->line('Order Date: ' . $notifiable->created_at->format('Y-m-d H:i:s'))
            ->line('Total: $' . number_format($notifiable->total, 2));

        $items = $notifiable->ordersItems;
        $mail->line('Items:');
        foreach ($items as $item) {
            $mail->line(' - ' . ($item->name ?? $item->product->name) . ' x' . $item->qty);
        }
        $mail->line('If you have any questions, just reply to this email.');

        return $mail;
    }

    public function toArray($notifiable): array
    {
        return [];
    }
}
