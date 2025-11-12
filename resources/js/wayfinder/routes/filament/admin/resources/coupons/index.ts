import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/coupons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const coupons = {
    index: Object.assign(index, index),
}

export default coupons