import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:138
 * @route /subscribe/{plan}/cancel
 */
export const cancel = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ['post'],
    url: '\/subscribe\/{plan}\/cancel',
}

/**
 * @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:138
 * @route /subscribe/{plan}/cancel
 */
cancel.url = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return cancel.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\SubscribeController::cancel
 * @see app/Http/Controllers/SubscribeController.php:138
 * @route /subscribe/{plan}/cancel
 */
cancel.post = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: cancel.url(args, options),
    method: 'post',
})

export default cancel