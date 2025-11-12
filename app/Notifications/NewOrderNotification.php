<?php

declare(strict_types=1);

namespace App\Notifications;

use App\Models\Order;
use App\Models\OrdersItem;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;
use NotificationChannels\Telegram\TelegramMessage;

class NewOrderNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct()
    {
    }

    public function via($notifiable): array
    {
        return ['telegram'];
    }

    public function toTelegram(Order $notifiable): TelegramMessage
    {
        $chatId = config('services.telegram.chat_id');

        return TelegramMessage::create()
            ->content('🛒 New Order Notification')
            ->line('🆔 Order ID: #ORDER-' . str("$notifiable->id")->padLeft(5, '0'))
            ->lineIf($notifiable->ordersItems()->where('is_digital_download', true)->exists(), '📱 Digital Download: Yes')
            ->line('👤 Customer: ' . $notifiable->user->name)
            ->line('📧 Email: ' . $notifiable->user->email)
            ->line('🕒 Created: ' . $notifiable->created_at->format('Y-m-d H:i:s'))
            ->line('💰 Total: $' . number_format($notifiable->total, 2))
            ->line('📋 Items: ' . $notifiable->ordersItems->count() . ' item(s)')
            ->line('')
            ->line('Order Items:')
            ->line(
                $notifiable->ordersItems
                    ->map(fn (OrdersItem $item) => '📦 ' . $item->name . ' x' . $item->qty)
                    ->implode("\n")
            )
            ->to($chatId);
    }

    public function toArray($notifiable): array
    {
        return [];
    }
}
