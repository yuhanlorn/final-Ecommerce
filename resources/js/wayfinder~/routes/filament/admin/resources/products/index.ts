import create from './create'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\ListProducts::index
 * @see app/Filament/Admin/Resources/ProductResource/Pages/ListProducts.php:7
 * @route /admin/products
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
    url: '\/admin\/products',
}

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\ListProducts::index
 * @see app/Filament/Admin/Resources/ProductResource/Pages/ListProducts.php:7
 * @route /admin/products
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\ListProducts::index
 * @see app/Filament/Admin/Resources/ProductResource/Pages/ListProducts.php:7
 * @route /admin/products
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ProductResource\Pages\ListProducts::index
 * @see app/Filament/Admin/Resources/ProductResource/Pages/ListProducts.php:7
 * @route /admin/products
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const products = {
    index, 
    create, 
    edit,
}

export default products