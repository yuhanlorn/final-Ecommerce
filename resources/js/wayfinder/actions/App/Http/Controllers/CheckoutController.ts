import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:45
 * @route '/checkout'
 */
export const process = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(options),
    method: 'post',
})

process.definition = {
    methods: ["post"],
    url: '/checkout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:45
 * @route '/checkout'
 */
process.url = (options?: RouteQueryOptions) => {
    return process.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:45
 * @route '/checkout'
 */
process.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
export const orderProcess = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: orderProcess.url(options),
    method: 'post',
})

orderProcess.definition = {
    methods: ["post"],
    url: '/order/process',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
orderProcess.url = (options?: RouteQueryOptions) => {
    return orderProcess.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:94
 * @route '/order/process'
 */
orderProcess.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: orderProcess.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
export const index = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/checkout/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
index.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
index.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
index.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CheckoutController::applyCoupon
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
export const applyCoupon = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: applyCoupon.url(options),
    method: 'post',
})

applyCoupon.definition = {
    methods: ["post"],
    url: '/coupon/apply',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::applyCoupon
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
applyCoupon.url = (options?: RouteQueryOptions) => {
    return applyCoupon.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::applyCoupon
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
applyCoupon.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: applyCoupon.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CheckoutController::removeCoupon
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
export const removeCoupon = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: removeCoupon.url(options),
    method: 'post',
})

removeCoupon.definition = {
    methods: ["post"],
    url: '/coupon/remove',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::removeCoupon
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
removeCoupon.url = (options?: RouteQueryOptions) => {
    return removeCoupon.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::removeCoupon
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
removeCoupon.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: removeCoupon.url(options),
    method: 'post',
})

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
const CheckoutController = { process, orderProcess, index, applyCoupon, removeCoupon, success, canceled, thankYou }

export default CheckoutController