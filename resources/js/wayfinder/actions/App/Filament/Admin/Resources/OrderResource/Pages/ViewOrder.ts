import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\OrderResource\Pages\ViewOrder::__invoke
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ViewOrder.php:7
 * @route '/admin/orders/{record}/show'
 */
const ViewOrder = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ViewOrder.url(args, options),
    method: 'get',
})

ViewOrder.definition = {
    methods: ["get","head"],
    url: '/admin/orders/{record}/show',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\OrderResource\Pages\ViewOrder::__invoke
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ViewOrder.php:7
 * @route '/admin/orders/{record}/show'
 */
ViewOrder.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return ViewOrder.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\OrderResource\Pages\ViewOrder::__invoke
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ViewOrder.php:7
 * @route '/admin/orders/{record}/show'
 */
ViewOrder.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ViewOrder.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\OrderResource\Pages\ViewOrder::__invoke
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ViewOrder.php:7
 * @route '/admin/orders/{record}/show'
 */
ViewOrder.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ViewOrder.url(args, options),
    method: 'head',
})
export default ViewOrder