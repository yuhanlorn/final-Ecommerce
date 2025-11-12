import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::ListCarts
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
const ListCarts = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListCarts.url(options),
    method: 'get',
})

ListCarts.definition = {
    methods: ['get','head'],
    url: '\/admin\/carts',
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::ListCarts
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
ListCarts.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListCarts.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::ListCarts
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
ListCarts.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListCarts.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\ListCarts::ListCarts
 * @see app/Filament/Admin/Resources/CartResource/Pages/ListCarts.php:7
 * @route /admin/carts
 */
ListCarts.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListCarts.url(options),
    method: 'head',
})

export default ListCarts