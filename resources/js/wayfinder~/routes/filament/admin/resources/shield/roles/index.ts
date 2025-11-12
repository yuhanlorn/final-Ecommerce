import create from './create'
import view from './view'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::index
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
export const index = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::index
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::index
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\ListRoles::index
 * @see app/Filament/Admin/Resources/RoleResource/Pages/ListRoles.php:7
 * @route /admin/shield/roles
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const roles = {
    index, 
    create, 
    view, 
    edit,
}

export default roles