import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\IndexController::index
 * @see app/Http/Controllers/IndexController.php:19
 * @route /
 */
export const index = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/',
}

/**
 * @see \App\Http\Controllers\IndexController::index
 * @see app/Http/Controllers/IndexController.php:19
 * @route /
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\IndexController::index
 * @see app/Http/Controllers/IndexController.php:19
 * @route /
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\IndexController::index
 * @see app/Http/Controllers/IndexController.php:19
 * @route /
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

/**
 * @see \App\Http\Controllers\IndexController::dashboard
 * @see app/Http/Controllers/IndexController.php:40
 * @route /dashboard
 */
export const dashboard = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ['get','head'],
    url: '\/dashboard',
}

/**
 * @see \App\Http\Controllers\IndexController::dashboard
 * @see app/Http/Controllers/IndexController.php:40
 * @route /dashboard
 */
dashboard.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return dashboard.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\IndexController::dashboard
 * @see app/Http/Controllers/IndexController.php:40
 * @route /dashboard
 */
dashboard.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\IndexController::dashboard
 * @see app/Http/Controllers/IndexController.php:40
 * @route /dashboard
 */
dashboard.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: dashboard.url(options),
    method: 'head',
})

const IndexController = { index, dashboard }

export default IndexController