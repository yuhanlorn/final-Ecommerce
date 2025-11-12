import { queryParams, type QueryParams } from './../../../../wayfinder'

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::SettingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
const SettingsHub = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SettingsHub.url(options),
    method: 'get',
})

SettingsHub.definition = {
    methods: ['get','head'],
    url: '\/admin\/settings-hub',
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::SettingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
SettingsHub.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return SettingsHub.definition.url + queryParams(options)
}

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::SettingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
SettingsHub.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: SettingsHub.url(options),
    method: 'get',
})

/**
 * @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::SettingsHub
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route /admin/settings-hub
 */
SettingsHub.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: SettingsHub.url(options),
    method: 'head',
})

export default SettingsHub