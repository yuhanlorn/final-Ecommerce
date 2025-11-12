import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
export const addressStore = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: addressStore.url(options),
    method: 'post',
})

addressStore.definition = {
    methods: ["post"],
    url: '/client/address/store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
addressStore.url = (options?: RouteQueryOptions) => {
    return addressStore.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClientApiController::addressStore
 * @see app/Http/Controllers/ClientApiController.php:10
 * @route '/client/address/store'
 */
addressStore.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: addressStore.url(options),
    method: 'post',
})
const ClientApiController = { addressStore }

export default ClientApiController