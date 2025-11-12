import { queryParams, type QueryParams } from './../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::view
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
export const view = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles\/{record}',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::view
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
view.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { record: args }
    }

    if (Array.isArray(args)) {
        args = {
            record: args[0],
        }
    }

    const parsedArgs = {
        record: args.record,
    }

    return view.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::view
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
view.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: view.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::view
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
view.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: view.url(args, options),
    method: 'head',
})

export default view