import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::CreateCart
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route /admin/carts/create
 */
const CreateCart = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateCart.url(options),
    method: 'get',
})

CreateCart.definition = {
    methods: ['get','head'],
    url: '\/admin\/carts\/create',
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::CreateCart
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route /admin/carts/create
 */
CreateCart.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return CreateCart.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::CreateCart
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route /admin/carts/create
 */
CreateCart.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateCart.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CartResource\Pages\CreateCart::CreateCart
 * @see app/Filament/Admin/Resources/CartResource/Pages/CreateCart.php:7
 * @route /admin/carts/create
 */
CreateCart.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: CreateCart.url(options),
    method: 'head',
})

export default CreateCart