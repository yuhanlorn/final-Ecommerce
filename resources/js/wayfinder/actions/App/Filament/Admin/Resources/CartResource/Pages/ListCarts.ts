import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route '/admin/carts'
 */
const ListCarts = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListCarts.url(options),
    method: 'get',
})

ListCarts.definition = {
    methods: ["get","head"],
    url: '/admin/carts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route '/admin/carts'
 */
ListCarts.url = (options?: RouteQueryOptions) => {
    return ListCarts.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route '/admin/carts'
 */
ListCarts.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListCarts.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route '/admin/carts'
 */
ListCarts.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListCarts.url(options),
    method: 'head',
})
export default ListCarts