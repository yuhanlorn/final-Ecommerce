import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\EditOrder::EditOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/EditOrder.php:7
 * @route /admin/orders/{record}/edit
 */
const EditOrder = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditOrder.url(args, options),
    method: 'get',
})

EditOrder.definition = {
    methods: ['get','head'],
    url: '\/admin\/orders\/{record}\/edit',
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\EditOrder::EditOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/EditOrder.php:7
 * @route /admin/orders/{record}/edit
 */
EditOrder.url = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return EditOrder.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\EditOrder::EditOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/EditOrder.php:7
 * @route /admin/orders/{record}/edit
 */
EditOrder.get = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: EditOrder.url(args, options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\OrderResource\Pages\EditOrder::EditOrder
 * @see app/Filament/Admin/Resources/OrderResource/Pages/EditOrder.php:7
 * @route /admin/orders/{record}/edit
 */
EditOrder.head = (args: { record: string | number } | [record: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: EditOrder.url(args, options),
    method: 'head',
})

export default EditOrder