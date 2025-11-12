import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route '/admin/shipping-rules'
 */
const ListShippingRules = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippingRules.url(options),
    method: 'get',
})

ListShippingRules.definition = {
    methods: ["get","head"],
    url: '/admin/shipping-rules',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route '/admin/shipping-rules'
 */
ListShippingRules.url = (options?: RouteQueryOptions) => {
    return ListShippingRules.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route '/admin/shipping-rules'
 */
ListShippingRules.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListShippingRules.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::__invoke
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route '/admin/shipping-rules'
 */
ListShippingRules.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListShippingRules.url(options),
    method: 'head',
})
export default ListShippingRules