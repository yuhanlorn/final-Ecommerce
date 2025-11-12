import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
export const store = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ['post'],
    url: '\/client\/address\/store',
}

/**
 * @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
store.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return store.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
store.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(options),
    method: 'post',
})

export default store