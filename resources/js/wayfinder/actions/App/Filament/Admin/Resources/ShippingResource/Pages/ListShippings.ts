import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route '/admin/shippings'
 */
const ListShippings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippings.url(options),
    method: 'get',
})

ListShippings.definition = {
    methods: ["get","head"],
    url: '/admin/shippings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route '/admin/shippings'
 */
ListShippings.url = (options?: RouteQueryOptions) => {
    return ListShippings.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route '/admin/shippings'
 */
ListShippings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippings.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route '/admin/shippings'
 */
ListShippings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListShippings.url(options),
    method: 'head',
})
export default ListShippings