import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
const ListCoupons = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListCoupons.url(options),
    method: 'get',
})

ListCoupons.definition = {
    methods: ["get","head"],
    url: '/admin/coupons',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
ListCoupons.url = (options?: RouteQueryOptions) => {
    return ListCoupons.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
ListCoupons.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListCoupons.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\CouponResource\Pages\ListCoupons::__invoke
 * @see app/Filament/Admin/Resources/CouponResource/Pages/ListCoupons.php:7
 * @route '/admin/coupons'
 */
ListCoupons.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListCoupons.url(options),
    method: 'head',
})
export default ListCoupons