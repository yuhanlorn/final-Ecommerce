import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::EditShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route /admin/shipping-rules/{record}/edit
 */
const EditShippingRule = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditShippingRule.url(args, options),
    method: 'get',
})

EditShippingRule.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-rules\/{record}\/edit',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::EditShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route /admin/shipping-rules/{record}/edit
 */
EditShippingRule.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { record: args }
    }

    if (Array.isArray(args)) {
        args = {
            record: args[0],
        }
    }

    const parsedArgs = {
        record: args.record,
    }

    return EditShippingRule.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::EditShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route /admin/shipping-rules/{record}/edit
 */
EditShippingRule.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditShippingRule.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingRuleResource\Pages\EditShippingRule::EditShippingRule
 * @see app/Filament/Admin/Resources/ShippingRuleResource/Pages/EditShippingRule.php:7
 * @route /admin/shipping-rules/{record}/edit
 */
EditShippingRule.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: EditShippingRule.url(args, options),
    method: 'head',
})

export default EditShippingRule