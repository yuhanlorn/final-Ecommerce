import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CheckoutController::success
 * @see app/Http/Controllers/CheckoutController.php:213
 * @route '/success'
 */
export const success = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: success.url(options),
    method: 'get',
})

success.definition = {
    methods: ["get","head"],
    url: '/success',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CheckoutController::success
 * @see app/Http/Controllers/CheckoutController.php:213
 * @route '/success'
 */
success.url = (options?: RouteQueryOptions) => {
    return success.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::success
 * @see app/Http/Controllers/CheckoutController.php:213
 * @route '/success'
 */
success.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: success.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CheckoutController::success
 * @see app/Http/Controllers/CheckoutController.php:213
 * @route '/success'
 */
success.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: success.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CheckoutController::canceled
 * @see app/Http/Controllers/CheckoutController.php:246
 * @route '/cancel'
 */
export const canceled = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: canceled.url(options),
    method: 'get',
})

canceled.definition = {
    methods: ["get","head"],
    url: '/cancel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CheckoutController::canceled
 * @see app/Http/Controllers/CheckoutController.php:246
 * @route '/cancel'
 */
canceled.url = (options?: RouteQueryOptions) => {
    return canceled.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::canceled
 * @see app/Http/Controllers/CheckoutController.php:246
 * @route '/cancel'
 */
canceled.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: canceled.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CheckoutController::canceled
 * @see app/Http/Controllers/CheckoutController.php:246
 * @route '/cancel'
 */
canceled.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: canceled.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CheckoutController::thankYou
 * @see app/Http/Controllers/CheckoutController.php:260
 * @route '/thank-you/{token}'
 */
export const thankYou = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: thankYou.url(args, options),
    method: 'get',
})

thankYou.definition = {
    methods: ["get","head"],
    url: '/thank-you/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CheckoutController::thankYou
 * @see app/Http/Controllers/CheckoutController.php:260
 * @route '/thank-you/{token}'
 */
thankYou.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return thankYou.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::thankYou
 * @see app/Http/Controllers/CheckoutController.php:260
 * @route '/thank-you/{token}'
 */
thankYou.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: thankYou.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CheckoutController::thankYou
 * @see app/Http/Controllers/CheckoutController.php:260
 * @route '/thank-you/{token}'
 */
thankYou.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: thankYou.url(args, options),
    method: 'head',
})
const checkout = {
    success: Object.assign(success, success),
canceled: Object.assign(canceled, canceled),
thankYou: Object.assign(thankYou, thankYou),
}

export default checkout