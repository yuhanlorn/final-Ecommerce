import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\EditCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/EditCart.php:7
 * @route '/admin/carts/{record}/edit'
 */
const EditCart = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditCart.url(args, options),
    method: 'get',
})

EditCart.definition = {
    methods: ["get","head"],
    url: '/admin/carts/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\EditCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/EditCart.php:7
 * @route '/admin/carts/{record}/edit'
 */
EditCart.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return EditCart.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\EditCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/EditCart.php:7
 * @route '/admin/carts/{record}/edit'
 */
EditCart.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditCart.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\CartResource\Pages\EditCart::__invoke
 * @see app/Filament/Admin/Resources/CartResource/Pages/EditCart.php:7
 * @route '/admin/carts/{record}/edit'
 */
EditCart.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: EditCart.url(args, options),
    method: 'head',
})
export default EditCart