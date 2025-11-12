import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\CreateRole::CreateRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/CreateRole.php:7
 * @route /admin/shield/roles/create
 */
const CreateRole = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateRole.url(options),
    method: 'get',
})

CreateRole.definition = {
    methods: ['get','head'],
    url: '\/admin\/shield\/roles\/create',
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\CreateRole::CreateRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/CreateRole.php:7
 * @route /admin/shield/roles/create
 */
CreateRole.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return CreateRole.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\CreateRole::CreateRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/CreateRole.php:7
 * @route /admin/shield/roles/create
 */
CreateRole.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: CreateRole.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\RoleResource\Pages\CreateRole::CreateRole
 * @see app/Filament/Admin/Resources/RoleResource/Pages/CreateRole.php:7
 * @route /admin/shield/roles/create
 */
CreateRole.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: CreateRole.url(options),
    method: 'head',
})

export default CreateRole