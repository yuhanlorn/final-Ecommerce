import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
export const process = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: process.url(options),
    method: 'post',
})

process.definition = {
    methods: ['post'],
    url: '\/order\/process',
}

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
process.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return process.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
process.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: process.url(options),
    method: 'post',
})

export default process