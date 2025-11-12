import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\EditShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/EditShipping.php:7
 * @route '/admin/shippings/{record}/edit'
 */
const EditShipping = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditShipping.url(args, options),
    method: 'get',
})

EditShipping.definition = {
    methods: ["get","head"],
    url: '/admin/shippings/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\EditShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/EditShipping.php:7
 * @route '/admin/shippings/{record}/edit'
 */
EditShipping.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { record: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    record: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        record: args.record,
                }

    return EditShipping.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\EditShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/EditShipping.php:7
 * @route '/admin/shippings/{record}/edit'
 */
EditShipping.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditShipping.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingResource\Pages\EditShipping::__invoke
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/EditShipping.php:7
 * @route '/admin/shippings/{record}/edit'
 */
EditShipping.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: EditShipping.url(args, options),
    method: 'head',
})
export default EditShipping