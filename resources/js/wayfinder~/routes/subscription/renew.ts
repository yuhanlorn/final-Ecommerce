import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\SubscribeController::renew
 * @see app/Http/Controllers/SubscribeController.php:106
 * @route /subscribe/{plan}/renew
 */
export const renew = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: renew.url(args, options),
    method: 'post',
})

renew.definition = {
    methods: ['post'],
    url: '\/subscribe\/{plan}\/renew',
}

/**
 * @see \App\Http\Controllers\SubscribeController::renew
 * @see app/Http/Controllers/SubscribeController.php:106
 * @route /subscribe/{plan}/renew
 */
renew.url = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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
 * @see app/Http/Controllers/SubscribeController.php:106
 * @route /subscribe/{plan}/renew
 */
renew.post = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: renew.url(args, options),
    method: 'post',
})

export default renew