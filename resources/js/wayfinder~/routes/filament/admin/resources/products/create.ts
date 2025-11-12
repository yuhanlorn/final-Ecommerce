import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\CreateProduct::create
 * @see app/Filament/Admin/Resources/ProductResource/Pages/CreateProduct.php:7
 * @route /admin/products/create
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
    url: '\/admin\/products\/create',
}

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\CreateProduct::create
 * @see app/Filament/Admin/Resources/ProductResource/Pages/CreateProduct.php:7
 * @route /admin/products/create
 */
create.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return create.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\CreateProduct::create
 * @see app/Filament/Admin/Resources/ProductResource/Pages/CreateProduct.php:7
 * @route /admin/products/create
 */
create.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\CreateProduct::create
 * @see app/Filament/Admin/Resources/ProductResource/Pages/CreateProduct.php:7
 * @route /admin/products/create
 */
create.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: create.url(options),
    method: 'head',
})

export default create