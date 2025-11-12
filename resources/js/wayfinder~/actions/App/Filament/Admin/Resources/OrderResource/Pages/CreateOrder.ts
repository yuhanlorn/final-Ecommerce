import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::CreateOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
const CreateOrder = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateOrder.url(options),
    method: 'get',
})

CreateOrder.definition = {
    methods: ['get','head'],
    url: '\/admin\/orders\/create',
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::CreateOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
CreateOrder.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return CreateOrder.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::CreateOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
CreateOrder.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateOrder.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\CreateOrder::CreateOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/CreateOrder.php:7
 * @route /admin/orders/create
 */
CreateOrder.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: CreateOrder.url(options),
    method: 'head',
})

export default CreateOrder