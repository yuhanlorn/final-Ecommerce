import create from './create'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::index
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
export const index = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-rules',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::index
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::index
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\ListShippingRules::index
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/ListShippingRules.php:7
 * @route /admin/shipping-rules
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const shippingRules = {
    index, 
    create, 
    edit,
}

export default shippingRules