import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import addresses2498c9 from './addresses'
/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
export const subscription = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscription.url(options),
    method: 'get',
})

subscription.definition = {
    methods: ["get","head"],
    url: '/account/subscription',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.url = (options?: RouteQueryOptions) => {
    return subscription.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscription.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: subscription.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
export const security = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})

security.definition = {
    methods: ["get","head"],
    url: '/account/security',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.url = (options?: RouteQueryOptions) => {
    return security.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: security.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
export const addresses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})

addresses.definition = {
    methods: ["get","head"],
    url: '/account/addresses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.url = (options?: RouteQueryOptions) => {
    return addresses.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: addresses.url(options),
    method: 'head',
})
const account = {
    subscription: Object.assign(subscription, subscription),
security: Object.assign(security, security),
addresses: Object.assign(addresses, addresses2498c9),
}

export default account