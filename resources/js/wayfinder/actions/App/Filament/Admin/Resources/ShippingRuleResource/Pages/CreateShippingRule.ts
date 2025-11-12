import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route '/admin/shipping-rules/create'
 */
const CreateShippingRule = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateShippingRule.url(options),
    method: 'get',
})

CreateShippingRule.definition = {
    methods: ["get","head"],
    url: '/admin/shipping-rules/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route '/admin/shipping-rules/create'
 */
CreateShippingRule.url = (options?: RouteQueryOptions) => {
    return CreateShippingRule.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route '/admin/shipping-rules/create'
 */
CreateShippingRule.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateShippingRule.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route '/admin/shipping-rules/create'
 */
CreateShippingRule.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: CreateShippingRule.url(options),
    method: 'head',
})
export default CreateShippingRule