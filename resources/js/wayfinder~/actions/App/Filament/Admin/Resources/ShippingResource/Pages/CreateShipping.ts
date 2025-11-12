import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::CreateShipping
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
const CreateShipping = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateShipping.url(options),
    method: 'get',
})

CreateShipping.definition = {
    methods: ['get','head'],
    url: '\/admin\/shippings\/create',
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::CreateShipping
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
CreateShipping.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return CreateShipping.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::CreateShipping
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
CreateShipping.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateShipping.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ShippingResource\Pages\CreateShipping::CreateShipping
 * @see app/Filament/Admin/Resources/ShippingResource/Pages/CreateShipping.php:7
 * @route /admin/shippings/create
 */
CreateShipping.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: CreateShipping.url(options),
    method: 'head',
})

export default CreateShipping