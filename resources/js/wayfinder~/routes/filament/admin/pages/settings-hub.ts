import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::settingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
export const settingsHub = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: settingsHub.url(options),
    method: 'get',
})

settingsHub.definition = {
    methods: ['get','head'],
    url: '\/admin\/settings-hub',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::settingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
settingsHub.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return settingsHub.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::settingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
settingsHub.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: settingsHub.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::settingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
settingsHub.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: settingsHub.url(options),
    method: 'head',
})

export default settingsHub