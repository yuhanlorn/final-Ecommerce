import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::socialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
export const socialMenuSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: socialMenuSettings.url(options),
    method: 'get',
})

socialMenuSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/social-menu-settings',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::socialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
socialMenuSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return socialMenuSettings.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::socialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
socialMenuSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: socialMenuSettings.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::socialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
socialMenuSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: socialMenuSettings.url(options),
    method: 'head',
})

export default socialMenuSettings