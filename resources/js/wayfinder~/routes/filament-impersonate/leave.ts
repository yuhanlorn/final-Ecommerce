import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see vendor/stechstudio/filament-impersonate/routes/web.php:6
 * @route /filament-impersonate/leave
 */
export const leave = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: leave.url(options),
    method: 'get',
})

leave.definition = {
    methods: ['get','head'],
    url: '\/filament-impersonate\/leave',
}

/**
 * @see vendor/stechstudio/filament-impersonate/routes/web.php:6
 * @route /filament-impersonate/leave
 */
leave.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return leave.definition.url + queryParams(options)
}

/**
 * @see vendor/stechstudio/filament-impersonate/routes/web.php:6
 * @route /filament-impersonate/leave
 */
leave.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: leave.url(options),
    method: 'get',
})

/**
 * @see vendor/stechstudio/filament-impersonate/routes/web.php:6
 * @route /filament-impersonate/leave
 */
leave.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: leave.url(options),
    method: 'head',
})

export default leave