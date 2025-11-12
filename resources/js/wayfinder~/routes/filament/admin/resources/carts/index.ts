import create from './create'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::index
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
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
    url: '\/admin\/carts',
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::index
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::index
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::index
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const carts = {
    index, 
    create, 
    edit,
}

export default carts