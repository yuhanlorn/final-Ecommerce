import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route '/admin/carts/create'
 */
const CreateCart = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateCart.url(options),
    method: 'get',
})

CreateCart.definition = {
    methods: ["get","head"],
    url: '/admin/carts/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route '/admin/carts/create'
 */
CreateCart.url = (options?: RouteQueryOptions) => {
    return CreateCart.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route '/admin/carts/create'
 */
CreateCart.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateCart.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route '/admin/carts/create'
 */
CreateCart.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: CreateCart.url(options),
    method: 'head',
})
export default CreateCart