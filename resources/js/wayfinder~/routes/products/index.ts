import show from './show'
import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\ArtworkController::index
 * @see app/Http/Controllers/ArtworkController.php:21
 * @route /products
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
    url: '\/products',
}

/**
 * @see \App\Http\Controllers\ArtworkController::index
 * @see app/Http/Controllers/ArtworkController.php:21
 * @route /products
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\ArtworkController::index
 * @see app/Http/Controllers/ArtworkController.php:21
 * @route /products
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\ArtworkController::index
 * @see app/Http/Controllers/ArtworkController.php:21
 * @route /products
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const products = {
    index, 
    show,
}

export default products