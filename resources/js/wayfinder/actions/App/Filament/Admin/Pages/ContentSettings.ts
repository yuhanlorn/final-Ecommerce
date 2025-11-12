import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
const ContentSettings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ContentSettings.url(options),
    method: 'get',
})

ContentSettings.definition = {
    methods: ["get","head"],
    url: '/admin/content-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
ContentSettings.url = (options?: RouteQueryOptions) => {
    return ContentSettings.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
ContentSettings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ContentSettings.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Pages\ContentSettings::__invoke
 * @see app/Filament/Admin/Pages/ContentSettings.php:7
 * @route '/admin/content-settings'
 */
ContentSettings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ContentSettings.url(options),
    method: 'head',
})
export default ContentSettings