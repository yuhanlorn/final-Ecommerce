import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route /subscribe/plan
 */
export const plan = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: plan.url(options),
    method: 'get',
})

plan.definition = {
    methods: ['get','head'],
    url: '\/subscribe\/plan',
}

/**
 * @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route /subscribe/plan
 */
plan.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return plan.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route /subscribe/plan
 */
plan.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: plan.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\SubscribeController::plan
 * @see app/Http/Controllers/SubscribeController.php:20
 * @route /subscribe/plan
 */
plan.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: plan.url(options),
    method: 'head',
})

/**
 * @see \App\Http\Controllers\SubscribeController::subscribe
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
export const subscribe = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: subscribe.url(args, options),
    method: 'post',
})

subscribe.definition = {
    methods: ['post'],
    url: '\/subscribe\/{plan}',
}

/**
 * @see \App\Http\Controllers\SubscribeController::subscribe
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
subscribe.url = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return subscribe.definition.url
            .replace('{plan}', parsedArgs.plan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\SubscribeController::subscribe
 * @see app/Http/Controllers/SubscribeController.php:38
 * @route /subscribe/{plan}
 */
subscribe.post = (args: { plan: number | { id: number } } | [plan: number | { id: number }] | number | { id: number }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: subscribe.url(args, options),
    method: 'post',
})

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

/**
 * @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:178
 * @route /subscribe/manage
 */
export const manage = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: manage.url(options),
    method: 'get',
})

manage.definition = {
    methods: ['get','head'],
    url: '\/subscribe\/manage',
}

/**
 * @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:178
 * @route /subscribe/manage
 */
manage.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return manage.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:178
 * @route /subscribe/manage
 */
manage.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: manage.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\SubscribeController::manage
 * @see app/Http/Controllers/SubscribeController.php:178
 * @route /subscribe/manage
 */
manage.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: manage.url(options),
    method: 'head',
})

const SubscribeController = { plan, subscribe, renew, cancel, manage }

export default SubscribeController