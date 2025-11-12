import { queryParams, type QueryParams } from './../../wayfinder'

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

export default plan