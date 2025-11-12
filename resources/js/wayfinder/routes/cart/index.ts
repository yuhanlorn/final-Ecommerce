import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import addresses2498c9 from './addresses'
/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/cart',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
export const add = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

add.definition = {
    methods: ["post"],
    url: '/cart/add',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
add.url = (options?: RouteQueryOptions) => {
    return add.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
add.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
export const deleteMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

deleteMethod.definition = {
    methods: ["post"],
    url: '/cart/delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
deleteMethod.url = (options?: RouteQueryOptions) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
deleteMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
export const addresses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})

addresses.definition = {
    methods: ["get","head"],
    url: '/cart/addresses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.url = (options?: RouteQueryOptions) => {
    return addresses.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: addresses.url(options),
    method: 'head',
})
const cart = {
    show: Object.assign(show, show),
add: Object.assign(add, add),
delete: Object.assign(deleteMethod, deleteMethod),
addresses: Object.assign(addresses, addresses2498c9),
}

export default cart