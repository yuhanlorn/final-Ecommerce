import create from './create'
import edit from './edit'
import view from './view'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::index
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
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
    url: '\/admin\/orders',
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::index
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::index
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\ListOrders::index
 * @see app/Filament/Admin/Resources/OrderResource/Pages/ListOrders.php:7
 * @route /admin/orders
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const orders = {
    index, 
    create, 
    edit, 
    view,
}

export default orders