<?php

declare(strict_types=1);

namespace App\Enums;

use Exception;
use Filament\Support\Contracts\HasIcon;
use Filament\Support\Contracts\HasLabel;
use Filament\Support\Contracts\HasColor;
use Illuminate\Support\Collection;

enum OrderStatus: string implements HasLabel, HasColor, HasIcon
{
    case Draft = 'draft';
    case Processing = 'processing';
    case AwaitingShipment = 'awaiting_shipment';
    case Shipped = 'shipped';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
    public function getLabel(): string
    {
        return match ($this) {
            self::Draft => 'Draft',
            self::Processing => 'Processing',
            self::AwaitingShipment => 'Awaiting Shipment',
            self::Shipped => 'Shipped',
            self::Completed => 'Completed',
            self::Cancelled => 'Cancelled',
        };
    }

    public function getColor(): string
    {
        return match ($this) {
            self::Draft,
            self::Processing => 'info',
            self::AwaitingShipment => 'warning',
            self::Shipped, self::Completed => 'success',
            self::Cancelled => 'danger',
        };
    }

    public static function getOptions(): array
    {
        return collect(self::cases())->mapWithKeys(fn ($status) => [
            $status->value => $status->getLabel(),
        ])->toArray();
    }

    /**
     * @return Collection<self>
     */
    public static function excludeStatuses(): Collection
    {
        return collect([self::Draft, self::Cancelled]);
    }

    public function getProgressSteps(): array
    {
        return match ($this) {
            self::Draft => [
                'key' => 'draft',
                'label' => 'Order Created',
                'completed' => false,
            ],
            self::Processing => [
                'key' => 'processing',
                'label' => 'Processing',
                'completed' => false,
            ],
            self::AwaitingShipment => [
                'key' => 'awaiting_shipment',
                'label' => 'Awaiting Shipment',
                'completed' => false,
            ],
            self::Shipped => [
                'key' => 'shipped',
                'label' => 'Shipped',
                'completed' => false,
            ],
            self::Completed => [
                'key' => 'completed',
            'label' => 'Completed',
                'completed' => false,
            ],
            self::Cancelled => [
                'key' => 'cancelled',
                'label' => 'Cancelled',
                'completed' => false,
            ]
        };
    }

    public function getProgressPercentage(): int
    {
        return match ($this) {
            self::Draft => 10,
            self::Processing => 25,
            self::AwaitingShipment => 50,
            self::Shipped => 75,
            self::Completed => 100,
            self::Cancelled => 0,
        };
    }

    public function getIcon(): ?string
    {
        return match ($this) {
            self::Processing => 'heroicon-m-sparkles',
            self::AwaitingShipment => 'heroicon-m-arrow-path',
            self::Shipped => 'heroicon-m-truck',
            self::Completed => 'heroicon-m-check-badge',
            self::Cancelled => 'heroicon-m-x-circle',
            self::Draft => 'heroicon-m-document',
        };
    }
}
