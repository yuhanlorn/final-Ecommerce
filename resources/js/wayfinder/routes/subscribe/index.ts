import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route '/subscribe/plan'
 */
export const plan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: plan.url(options),
    method: 'get',
})

plan.definition = {
    methods: ["get","head"],
    url: '/subscribe/plan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route '/subscribe/plan'
 */
plan.url = (options?: RouteQueryOptions) => {
    return plan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route '/subscribe/plan'
 */
plan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: plan.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route '/subscribe/plan'
 */
plan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: plan.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route '/subscribe/{plan}'
 */
export const process = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(args, options),
    method: 'post',
})

process.definition = {
    methods: ["post"],
    url: '/subscribe/{plan}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route '/subscribe/{plan}'
 */
process.url = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return process.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route '/subscribe/{plan}'
 */
process.post = (args: { plan: number | { id: number } } | [plan: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: process.url(args, options),
    method: 'post',
})
const subscribe = {
    plan: Object.assign(plan, plan),
process: Object.assign(process, process),
}

export default subscribe