import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CheckoutController::apply
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
export const apply = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: apply.url(options),
    method: 'post',
})

apply.definition = {
    methods: ["post"],
    url: '/coupon/apply',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::apply
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
apply.url = (options?: RouteQueryOptions) => {
    return apply.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::apply
 * @see app/Http/Controllers/CheckoutController.php:113
 * @route '/coupon/apply'
 */
apply.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: apply.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CheckoutController::remove
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
export const remove = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: remove.url(options),
    method: 'post',
})

remove.definition = {
    methods: ["post"],
    url: '/coupon/remove',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CheckoutController::remove
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
remove.url = (options?: RouteQueryOptions) => {
    return remove.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CheckoutController::remove
 * @see app/Http/Controllers/CheckoutController.php:183
 * @route '/coupon/remove'
 */
remove.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: remove.url(options),
    method: 'post',
})
const coupon = {
    apply: Object.assign(apply, apply),
remove: Object.assign(remove, remove),
}

export default coupon