import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\OrderController::print
 * @see app/Http/Controllers/OrderController.php:19
 * @route /order/print/{order}
 */
export const print = (args: { order: number | { id: number } } | [order: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: print.url(args, options),
    method: 'get',
})

print.definition = {
    methods: ['get','head'],
    url: '\/order\/print\/{order}',
}

/**
 * @see \App\Http\Controllers\OrderController::print
 * @see app/Http/Controllers/OrderController.php:19
 * @route /order/print/{order}
 */
print.url = (args: { order: number | { id: number } } | [order: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { order: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            order: args[0],
        }
    }

    const parsedArgs = {
        order: typeof args.order === 'object'
            ? args.order.id
            : args.order,
    }

    return print.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\OrderController::print
 * @see app/Http/Controllers/OrderController.php:19
 * @route /order/print/{order}
 */
print.get = (args: { order: number | { id: number } } | [order: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: print.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\OrderController::print
 * @see app/Http/Controllers/OrderController.php:19
 * @route /order/print/{order}
 */
print.head = (args: { order: number | { id: number } } | [order: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: print.url(args, options),
    method: 'head',
})

const OrderController = { print }

export default OrderController