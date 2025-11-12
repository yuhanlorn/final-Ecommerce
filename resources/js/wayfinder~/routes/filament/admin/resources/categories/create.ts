import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\CreateCategory::create
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/CreateCategory.php:7
 * @route /admin/categories/create
 */
export const create = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ['get','head'],
    url: '\/admin\/categories\/create',
}

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\CreateCategory::create
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/CreateCategory.php:7
 * @route /admin/categories/create
 */
create.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return create.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\CreateCategory::create
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/CreateCategory.php:7
 * @route /admin/categories/create
 */
create.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\CreateCategory::create
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/CreateCategory.php:7
 * @route /admin/categories/create
 */
create.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: create.url(options),
    method: 'head',
})

export default create