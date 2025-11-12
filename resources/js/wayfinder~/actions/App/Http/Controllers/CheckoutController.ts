import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:90
 * @route /checkout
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
    url: '\/checkout',
}

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:90
 * @route /checkout
 */
process.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return process.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CheckoutController::process
 * @see app/Http/Controllers/CheckoutController.php:90
 * @route /checkout
 */
process.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: process.url(options),
    method: 'post',
})

/**
 * @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
export const orderProcess = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: orderProcess.url(options),
    method: 'post',
})

orderProcess.definition = {
    methods: ['post'],
    url: '\/order\/process',
}

/**
 * @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
orderProcess.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return orderProcess.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CheckoutController::orderProcess
 * @see app/Http/Controllers/CheckoutController.php:51
 * @route /order/process
 */
orderProcess.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: orderProcess.url(options),
    method: 'post',
})

/**
 * @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:19
 * @route /checkout/{token}
 */
export const index = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/checkout\/{token}',
}

/**
 * @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:19
 * @route /checkout/{token}
 */
index.url = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    const parsedArgs = {
        token: args.token,
    }

    return index.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:19
 * @route /checkout/{token}
 */
index.get = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\CheckoutController::index
 * @see app/Http/Controllers/CheckoutController.php:19
 * @route /checkout/{token}
 */
index.head = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(args, options),
    method: 'head',
})

const CheckoutController = { process, orderProcess, index }

export default CheckoutController