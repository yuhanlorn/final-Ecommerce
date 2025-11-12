import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::CreateShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route /admin/shipping-rules/create
 */
const CreateShippingRule = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateShippingRule.url(options),
    method: 'get',
})

CreateShippingRule.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-rules\/create',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::CreateShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route /admin/shipping-rules/create
 */
CreateShippingRule.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return CreateShippingRule.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::CreateShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route /admin/shipping-rules/create
 */
CreateShippingRule.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateShippingRule.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\CreateShippingRule::CreateShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/CreateShippingRule.php:7
 * @route /admin/shipping-rules/create
 */
CreateShippingRule.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: CreateShippingRule.url(options),
    method: 'head',
})

export default CreateShippingRule