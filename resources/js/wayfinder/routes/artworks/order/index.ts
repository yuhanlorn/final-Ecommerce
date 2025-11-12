import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
export const process = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(options),
    method: 'post',
})

process.definition = {
    methods: ["post"],
    url: '/order/process',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
process.url = (options?: RouteQueryOptions) => {
    return process.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
process.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(options),
    method: 'post',
})
const order = {
    process: Object.assign(process, process),
}

export default order