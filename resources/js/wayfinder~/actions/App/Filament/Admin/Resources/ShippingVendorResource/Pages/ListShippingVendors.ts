import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::ListShippingVendors
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
const ListShippingVendors = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippingVendors.url(options),
    method: 'get',
})

ListShippingVendors.definition = {
    methods: ['get','head'],
    url: '\/admin\/shipping-vendors',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::ListShippingVendors
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
ListShippingVendors.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListShippingVendors.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::ListShippingVendors
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
ListShippingVendors.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippingVendors.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::ListShippingVendors
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
ListShippingVendors.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListShippingVendors.url(options),
    method: 'head',
})

export default ListShippingVendors