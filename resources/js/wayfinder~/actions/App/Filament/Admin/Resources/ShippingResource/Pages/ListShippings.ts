import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::ListShippings
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
const ListShippings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippings.url(options),
    method: 'get',
})

ListShippings.definition = {
    methods: ['get','head'],
    url: '\/admin\/shippings',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::ListShippings
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
ListShippings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListShippings.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::ListShippings
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
ListShippings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListShippings.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::ListShippings
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
ListShippings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListShippings.url(options),
    method: 'head',
})

export default ListShippings