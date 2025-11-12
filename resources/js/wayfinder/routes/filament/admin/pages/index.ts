import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})
/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
export const contentSettings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contentSettings.url(options),
    method: 'get',
})

contentSettings.definition = {
    methods: ["get","head"],
    url: '/admin/content-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
contentSettings.url = (options?: RouteQueryOptions) => {
    return contentSettings.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
contentSettings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contentSettings.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
contentSettings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: contentSettings.url(options),
    method: 'head',
})

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route '/admin/site-settings'
 */
export const siteSettings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: siteSettings.url(options),
    method: 'get',
})

siteSettings.definition = {
    methods: ["get","head"],
    url: '/admin/site-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route '/admin/site-settings'
 */
siteSettings.url = (options?: RouteQueryOptions) => {
    return siteSettings.definition.url + queryParams(options)
}

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route '/admin/site-settings'
 */
siteSettings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: siteSettings.url(options),
    method: 'get',
})
/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SiteSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SiteSettings.php:7
 * @route '/admin/site-settings'
 */
siteSettings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: siteSettings.url(options),
    method: 'head',
})

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route '/admin/social-menu-settings'
 */
export const socialMenuSettings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: socialMenuSettings.url(options),
    method: 'get',
})

socialMenuSettings.definition = {
    methods: ["get","head"],
    url: '/admin/social-menu-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route '/admin/social-menu-settings'
 */
socialMenuSettings.url = (options?: RouteQueryOptions) => {
    return socialMenuSettings.definition.url + queryParams(options)
}

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route '/admin/social-menu-settings'
 */
socialMenuSettings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: socialMenuSettings.url(options),
    method: 'get',
})
/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SocialMenuSettings::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SocialMenuSettings.php:7
 * @route '/admin/social-menu-settings'
 */
socialMenuSettings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: socialMenuSettings.url(options),
    method: 'head',
})

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route '/admin/settings-hub'
 */
export const settingsHub = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settingsHub.url(options),
    method: 'get',
})

settingsHub.definition = {
    methods: ["get","head"],
    url: '/admin/settings-hub',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route '/admin/settings-hub'
 */
settingsHub.url = (options?: RouteQueryOptions) => {
    return settingsHub.definition.url + queryParams(options)
}

/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route '/admin/settings-hub'
 */
settingsHub.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settingsHub.url(options),
    method: 'get',
})
/**
* @see \TomatoPHP\FilamentSettingsHub\Pages\SettingsHub::__invoke
 * @see vendor/tomatophp/filament-settings-hub/src/Pages/SettingsHub.php:7
 * @route '/admin/settings-hub'
 */
settingsHub.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settingsHub.url(options),
    method: 'head',
})
const pages = {
    dashboard: Object.assign(dashboard, dashboard),
contentSettings: Object.assign(contentSettings, contentSettings),
siteSettings: Object.assign(siteSettings, siteSettings),
socialMenuSettings: Object.assign(socialMenuSettings, socialMenuSettings),
settingsHub: Object.assign(settingsHub, settingsHub),
}

export default pages