import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
import order from './order'
import coupon from './coupon'
/**
* @see \App\Http\Controllers\CheckoutController::checkout
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
export const checkout = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkout.url(args, options),
    method: 'get',
})

checkout.definition = {
    methods: ["get","head"],
    url: '/checkout/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CheckoutController::checkout
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
checkout.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return checkout.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::checkout
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
checkout.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checkout.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CheckoutController::checkout
 * @see app/Http/Controllers/CheckoutController.php:59
 * @route '/checkout/{token}'
 */
checkout.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: checkout.url(args, options),
    method: 'head',
})
const artworks = {
    checkout: Object.assign(checkout, checkout),
order: Object.assign(order, order),
coupon: Object.assign(coupon, coupon),
}

export default artworks