import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
export const process = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: process.url(args, options),
    method: 'post',
})

process.definition = {
    methods: ['post'],
    url: '\/subscribe\/{plan}',
}

/**
 * @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
process.url = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return process.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\SubscribeController::process
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
process.post = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: process.url(args, options),
    method: 'post',
})

export default process