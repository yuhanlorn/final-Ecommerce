import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::__invoke
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route '/admin/shipping-vendors'
 */
const ListShippingVendors = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippingVendors.url(options),
    method: 'get',
})

ListShippingVendors.definition = {
    methods: ["get","head"],
    url: '/admin/shipping-vendors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::__invoke
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route '/admin/shipping-vendors'
 */
ListShippingVendors.url = (options?: RouteQueryOptions) => {
    return ListShippingVendors.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::__invoke
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route '/admin/shipping-vendors'
 */
ListShippingVendors.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippingVendors.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::__invoke
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route '/admin/shipping-vendors'
 */
ListShippingVendors.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListShippingVendors.url(options),
    method: 'head',
})
export default ListShippingVendors