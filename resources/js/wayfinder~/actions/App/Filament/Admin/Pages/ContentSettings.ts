import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::ContentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
const ContentSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ContentSettings.url(options),
    method: 'get',
})

ContentSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/content-settings',
}

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::ContentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
ContentSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ContentSettings.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::ContentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
ContentSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ContentSettings.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Pages\ContentSettings::ContentSettings
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route /admin/content-settings
 */
ContentSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ContentSettings.url(options),
    method: 'head',
})

export default ContentSettings