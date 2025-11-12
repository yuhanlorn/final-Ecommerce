import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::SiteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
const SiteSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SiteSettings.url(options),
    method: 'get',
})

SiteSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/site-settings',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::SiteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
SiteSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return SiteSettings.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::SiteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
SiteSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SiteSettings.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::SiteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
SiteSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: SiteSettings.url(options),
    method: 'head',
})

export default SiteSettings