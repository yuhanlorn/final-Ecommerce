import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::SocialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
const SocialMenuSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SocialMenuSettings.url(options),
    method: 'get',
})

SocialMenuSettings.definition = {
    methods: ['get','head'],
    url: '\/admin\/social-menu-settings',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::SocialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
SocialMenuSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return SocialMenuSettings.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::SocialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
SocialMenuSettings.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SocialMenuSettings.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::SocialMenuSettings
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route /admin/social-menu-settings
 */
SocialMenuSettings.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: SocialMenuSettings.url(options),
    method: 'head',
})

export default SocialMenuSettings