import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::edit
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
export const edit = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-vendors\/{record}\/edit',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::edit
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
edit.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return edit.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::edit
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
edit.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\EditShippingVendor::edit
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/EditShippingVendor.php:7
 * @route /admin/shipping-vendors/{record}/edit
 */
edit.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: edit.url(args, options),
    method: 'head',
})

export default edit