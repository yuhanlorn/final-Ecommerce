import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::contentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
export const contentSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: contentSettings.url(options),
    method: 'get',
})

contentSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/content-settings',
}

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::contentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
contentSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return contentSettings.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::contentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
contentSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: contentSettings.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::contentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
contentSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: contentSettings.url(options),
    method: 'head',
})

export default contentSettings