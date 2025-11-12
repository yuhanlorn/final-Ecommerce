import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SubscribeController::renew
 * @see app/Http/Controllers/SubscribeController.php:121
 * @route '/subscribe/{plan}/renew'
 */
export const renew = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: renew.url(args, options),
    method: 'post',
})

renew.definition = {
    methods: ["post"],
    url: '/subscribe/{plan}/renew',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SubscribeController::renew
 * @see app/Http/Controllers/SubscribeController.php:121
 * @route '/subscribe/{plan}/renew'
 */
renew.url = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { plan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { plan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    plan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        plan: typeof args.plan === 'object'
                ? args.plan.id
                : args.plan,
                }

    return renew.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubscribeController::renew
 * @see app/Http/Controllers/SubscribeController.php:121
 * @route '/subscribe/{plan}/renew'
 */
renew.post = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: renew.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:153
 * @route '/subscribe/{plan}/cancel'
 */
export const cancel = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/subscribe/{plan}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:153
 * @route '/subscribe/{plan}/cancel'
 */
cancel.url = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { plan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { plan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    plan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        plan: typeof args.plan === 'object'
                ? args.plan.id
                : args.plan,
                }

    return cancel.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:153
 * @route '/subscribe/{plan}/cancel'
 */
cancel.post = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:193
 * @route '/subscribe/manage'
 */
export const manage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: manage.url(options),
    method: 'get',
})

manage.definition = {
    methods: ["get","head"],
    url: '/subscribe/manage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:193
 * @route '/subscribe/manage'
 */
manage.url = (options?: RouteQueryOptions) => {
    return manage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:193
 * @route '/subscribe/manage'
 */
manage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: manage.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:193
 * @route '/subscribe/manage'
 */
manage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: manage.url(options),
    method: 'head',
})
const subscription = {
    renew: Object.assign(renew, renew),
cancel: Object.assign(cancel, cancel),
manage: Object.assign(manage, manage),
}

export default subscription