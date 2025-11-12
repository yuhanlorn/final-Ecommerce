import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::ListRoles
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
const ListRoles = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListRoles.url(options),
    method: 'get',
})

ListRoles.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::ListRoles
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
ListRoles.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListRoles.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::ListRoles
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
ListRoles.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListRoles.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::ListRoles
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
ListRoles.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListRoles.url(options),
    method: 'head',
})

export default ListRoles