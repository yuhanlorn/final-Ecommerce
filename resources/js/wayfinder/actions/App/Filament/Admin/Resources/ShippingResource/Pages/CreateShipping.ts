import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route '/admin/shippings/create'
 */
const CreateShipping = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateShipping.url(options),
    method: 'get',
})

CreateShipping.definition = {
    methods: ["get","head"],
    url: '/admin/shippings/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route '/admin/shippings/create'
 */
CreateShipping.url = (options?: RouteQueryOptions) => {
    return CreateShipping.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route '/admin/shippings/create'
 */
CreateShipping.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateShipping.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route '/admin/shippings/create'
 */
CreateShipping.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: CreateShipping.url(options),
    method: 'head',
})
export default CreateShipping