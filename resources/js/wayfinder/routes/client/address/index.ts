import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/client/address/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClientApiController::store
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const address = {
    store: Object.assign(store, store),
}

export default address