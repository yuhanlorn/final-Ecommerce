import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::ListOrders
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
const ListOrders = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListOrders.url(options),
    method: 'get',
})

ListOrders.definition = {
    methods: ['get','head'],
    url: '\/admin\/orders',
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::ListOrders
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
ListOrders.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListOrders.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::ListOrders
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
ListOrders.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListOrders.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::ListOrders
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
ListOrders.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListOrders.url(options),
    method: 'head',
})

export default ListOrders