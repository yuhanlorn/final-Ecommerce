import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route '/admin/shipping-rules/{record}/edit'
 */
const EditShippingRule = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditShippingRule.url(args, options),
    method: 'get',
})

EditShippingRule.definition = {
    methods: ["get","head"],
    url: '/admin/shipping-rules/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route '/admin/shipping-rules/{record}/edit'
 */
EditShippingRule.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return EditShippingRule.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route '/admin/shipping-rules/{record}/edit'
 */
EditShippingRule.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditShippingRule.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route '/admin/shipping-rules/{record}/edit'
 */
EditShippingRule.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: EditShippingRule.url(args, options),
    method: 'head',
})
export default EditShippingRule