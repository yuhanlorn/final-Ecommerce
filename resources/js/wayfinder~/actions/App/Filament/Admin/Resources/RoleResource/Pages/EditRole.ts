import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\EditRole::EditRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/EditRole.php:7
 * @route /admin/shield/roles/{record}/edit
 */
const EditRole = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditRole.url(args, options),
    method: 'get',
})

EditRole.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles\/{record}\/edit',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\EditRole::EditRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/EditRole.php:7
 * @route /admin/shield/roles/{record}/edit
 */
EditRole.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return EditRole.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\EditRole::EditRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/EditRole.php:7
 * @route /admin/shield/roles/{record}/edit
 */
EditRole.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditRole.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\EditRole::EditRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/EditRole.php:7
 * @route /admin/shield/roles/{record}/edit
 */
EditRole.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: EditRole.url(args, options),
    method: 'head',
})

export default EditRole