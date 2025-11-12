import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\UserResource\Pages\ListUsers::ListUsers
 * @see app/Filament/Admin/Resources/UserResource/Pages/ListUsers.php:7
 * @route /admin/users
 */
const ListUsers = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListUsers.url(options),
    method: 'get',
})

ListUsers.definition = {
    methods: ['get','head'],
    url: '\/admin\/users',
}

/**
 * @see \App\Filament\Admin\Resources\UserResource\Pages\ListUsers::ListUsers
 * @see app/Filament/Admin/Resources/UserResource/Pages/ListUsers.php:7
 * @route /admin/users
 */
ListUsers.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListUsers.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\UserResource\Pages\ListUsers::ListUsers
 * @see app/Filament/Admin/Resources/UserResource/Pages/ListUsers.php:7
 * @route /admin/users
 */
ListUsers.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListUsers.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\UserResource\Pages\ListUsers::ListUsers
 * @see app/Filament/Admin/Resources/UserResource/Pages/ListUsers.php:7
 * @route /admin/users
 */
ListUsers.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListUsers.url(options),
    method: 'head',
})

export default ListUsers