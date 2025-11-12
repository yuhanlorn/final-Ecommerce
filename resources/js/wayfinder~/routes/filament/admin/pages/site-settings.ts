import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::siteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
export const siteSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: siteSettings.url(options),
    method: 'get',
})

siteSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/site-settings',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::siteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
siteSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return siteSettings.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::siteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
siteSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: siteSettings.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::siteSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route /admin/site-settings
 */
siteSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: siteSettings.url(options),
    method: 'head',
})

export default siteSettings