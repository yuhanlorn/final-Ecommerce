import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Http\Controllers\ThemeController::show
 * @see app/Http/Controllers/ThemeController.php:16
 * @route /category/{category}
 */
export const show = (args: { category: string | { slug: string } } | [category: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ['get','head'],
    url: '\/category\/{category}',
}

/**
 * @see \App\Http\Controllers\ThemeController::show
 * @see app/Http/Controllers/ThemeController.php:16
 * @route /category/{category}
 */
show.url = (args: { category: string | { slug: string } } | [category: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { category: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
        args = { category: args.slug }
    }

    if (Array.isArray(args)) {
        args = {
            category: args[0],
        }
    }

    const parsedArgs = {
        category: typeof args.category === 'object'
            ? args.category.slug
            : args.category,
    }

    return show.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\ThemeController::show
 * @see app/Http/Controllers/ThemeController.php:16
 * @route /category/{category}
 */
show.get = (args: { category: string | { slug: string } } | [category: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: show.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\ThemeController::show
 * @see app/Http/Controllers/ThemeController.php:16
 * @route /category/{category}
 */
show.head = (args: { category: string | { slug: string } } | [category: string | { slug: string }] | string | { slug: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: show.url(args, options),
    method: 'head',
})

const ThemeController = { show }

export default ThemeController