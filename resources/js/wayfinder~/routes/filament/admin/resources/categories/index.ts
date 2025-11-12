import create from './create'
import edit from './edit'
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\ListCategories::index
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/ListCategories.php:7
 * @route /admin/categories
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
    url: '\/admin\/categories',
}

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\ListCategories::index
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/ListCategories.php:7
 * @route /admin/categories
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\ListCategories::index
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/ListCategories.php:7
 * @route /admin/categories
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\CategoryResource\Pages\ListCategories::index
 * @see app/Filament/Admin/Resources/CategoryResource/Pages/ListCategories.php:7
 * @route /admin/categories
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const categories = {
    index, 
    create, 
    edit,
}

export default categories