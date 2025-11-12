import create from './create'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::index
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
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
    url: '\/admin\/shippings',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::index
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::index
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\ListShippings::index
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/ListShippings.php:7
 * @route /admin/shippings
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const shippings = {
    index, 
    create, 
    edit,
}

export default shippings