import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::index
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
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
    url: '\/admin\/shipping-vendors',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::index
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::index
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingVendorResource\Pages\ListShippingVendors::index
 * @see app/Filament/Admin/Resources/ShippingVendorResource/Pages/ListShippingVendors.php:7
 * @route /admin/shipping-vendors
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const shippingVendors = {
    index, 
    edit,
}

export default shippingVendors