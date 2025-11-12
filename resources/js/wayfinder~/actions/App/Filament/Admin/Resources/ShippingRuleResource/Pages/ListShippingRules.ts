import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::ListShippingRules
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
const ListShippingRules = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippingRules.url(options),
    method: 'get',
})

ListShippingRules.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-rules',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::ListShippingRules
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
ListShippingRules.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListShippingRules.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::ListShippingRules
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
ListShippingRules.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippingRules.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::ListShippingRules
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
ListShippingRules.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListShippingRules.url(options),
    method: 'head',
})

export default ListShippingRules