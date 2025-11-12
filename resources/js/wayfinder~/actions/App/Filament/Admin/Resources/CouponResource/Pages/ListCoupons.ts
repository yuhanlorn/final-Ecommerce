import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::ListCoupons
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
const ListCoupons = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListCoupons.url(options),
    method: 'get',
})

ListCoupons.definition = {
    methods: ['get','head'],
    url: '\/admin\/coupons',
}

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::ListCoupons
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
ListCoupons.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListCoupons.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::ListCoupons
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
ListCoupons.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListCoupons.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::ListCoupons
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route /admin/coupons
 */
ListCoupons.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListCoupons.url(options),
    method: 'head',
})

export default ListCoupons