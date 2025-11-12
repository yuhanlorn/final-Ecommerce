import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::ViewRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
const ViewRole = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ViewRole.url(args, options),
    method: 'get',
})

ViewRole.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles\/{record}',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::ViewRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
ViewRole.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return ViewRole.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::ViewRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
ViewRole.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ViewRole.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ViewRole::ViewRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ViewRole.php:7
 * @route /admin/shield/roles/{record}
 */
ViewRole.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ViewRole.url(args, options),
    method: 'head',
})

export default ViewRole