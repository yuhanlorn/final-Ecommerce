import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::create
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
export const create = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ['get','head'],
    url: '\/admin\/shippings\/create',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::create
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
create.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return create.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::create
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
create.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::create
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
create.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: create.url(options),
    method: 'head',
})

export default create