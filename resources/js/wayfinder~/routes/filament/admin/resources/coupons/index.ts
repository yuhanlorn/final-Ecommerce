
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::index
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
export const index = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/admin\/coupons',
}

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::index
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::index
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::index
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const coupons = {
    index,
}

export default coupons