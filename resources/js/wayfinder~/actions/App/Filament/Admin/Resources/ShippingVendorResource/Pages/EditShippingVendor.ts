import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::EditShippingVendor
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
const EditShippingVendor = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditShippingVendor.url(args, options),
    method: 'get',
})

EditShippingVendor.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-vendors\/{record}\/edit',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::EditShippingVendor
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
EditShippingVendor.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return EditShippingVendor.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::EditShippingVendor
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
EditShippingVendor.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditShippingVendor.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::EditShippingVendor
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
EditShippingVendor.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: EditShippingVendor.url(args, options),
    method: 'head',
})

export default EditShippingVendor