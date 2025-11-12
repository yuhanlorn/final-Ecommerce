import { queryParams, type QueryParams } from './../../../../wayfinder'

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

/**
 * @see \App\Http\Controllers\ArtworkController::show
 * @see app/Http/Controllers/ArtworkController.php:108
 * @route /products/{product}
 */
export const show = (args: { product: string | { slug: string } } | [product: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ['get','head'],
    url: '\/products\/{product}',
}

/**
 * @see \App\Http\Controllers\ArtworkController::show
 * @see app/Http/Controllers/ArtworkController.php:108
 * @route /products/{product}
 */
show.url = (args: { product: string | { slug: string } } | [product: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { product: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
        args = { product: args.slug }
    }

    if (Array.isArray(args)) {
        args = {
            product: args[0],
        }
    }

    const parsedArgs = {
        product: typeof args.product === 'object'
            ? args.product.slug
            : args.product,
    }

    return show.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\ArtworkController::show
 * @see app/Http/Controllers/ArtworkController.php:108
 * @route /products/{product}
 */
show.get = (args: { product: string | { slug: string } } | [product: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\ArtworkController::show
 * @see app/Http/Controllers/ArtworkController.php:108
 * @route /products/{product}
 */
show.head = (args: { product: string | { slug: string } } | [product: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: show.url(args, options),
    method: 'head',
})

const ArtworkController = { index, show }

export default ArtworkController