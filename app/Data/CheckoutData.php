<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Data;

class CheckoutData extends Data
{
    public function __construct(
        public string $token,
        public int $address_id,
        public ?string $payment_method = null,
        public ?string $coupon_code = null
    ) {}

    public static function rules(): array
    {
        return [
            'token' => ['required', 'string', 'exists:orders,uuid'],
            'address_id' => ['required', 'integer', 'exists:addresses,id'],
            'payment_method' => ['nullable', 'string'],
            'coupon_code' => ['nullable', 'string', 'exists:coupons,code']
        ];
    }
}
