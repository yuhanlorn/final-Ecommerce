import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
export const deleteMethod = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: deleteMethod.url(options),
    method: 'post',
})

deleteMethod.definition = {
    methods: ['post'],
    url: '\/cart\/delete',
}

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
deleteMethod.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:62
 * @route /cart/delete
 */
deleteMethod.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: deleteMethod.url(options),
    method: 'post',
})

const deleteRoute = { deleteMethod }

export default deleteRoute