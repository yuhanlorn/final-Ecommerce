import { queryParams, type QueryParams } from './../../wayfinder'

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

export default manage