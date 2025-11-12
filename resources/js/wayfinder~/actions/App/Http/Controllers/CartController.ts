import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:17
 * @route /cart
 */
export const show = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ['get','head'],
    url: '\/cart',
}

/**
 * @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:17
 * @route /cart
 */
show.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return show.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:17
 * @route /cart
 */
show.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:17
 * @route /cart
 */
show.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: show.url(options),
    method: 'head',
})

/**
 * @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:25
 * @route /cart/add
 */
export const add = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: add.url(options),
    method: 'post',
})

add.definition = {
    methods: ['post'],
    url: '\/cart\/add',
}

/**
 * @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:25
 * @route /cart/add
 */
add.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return add.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:25
 * @route /cart/add
 */
add.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: add.url(options),
    method: 'post',
})

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
export const deleteMethod = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: deleteMethod.url(options),
    method: 'post',
})

deleteMethod.definition = {
    methods: ['post'],
    url: '\/cart\/delete',
}

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
deleteMethod.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
deleteMethod.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: deleteMethod.url(options),
    method: 'post',
})

const CartController = { show, add, deleteMethod, delete: deleteMethod }

export default CartController