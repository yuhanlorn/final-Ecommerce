import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::create
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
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
    url: '\/admin\/orders\/create',
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::create
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
create.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return create.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::create
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
create.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::create
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
create.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: create.url(options),
    method: 'head',
})

export default create