import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
export const addressStore = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: addressStore.url(options),
    method: 'post',
})

addressStore.definition = {
    methods: ['post'],
    url: '\/client\/address\/store',
}

/**
 * @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
addressStore.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return addressStore.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route /client/address/store
 */
addressStore.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: addressStore.url(options),
    method: 'post',
})

const ClientApiController = { addressStore }

export default ClientApiController