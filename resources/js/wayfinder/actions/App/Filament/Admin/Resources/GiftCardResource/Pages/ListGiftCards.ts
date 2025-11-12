import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
const ListGiftCards = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListGiftCards.url(options),
    method: 'get',
})

ListGiftCards.definition = {
    methods: ["get","head"],
    url: '/admin/gift-cards',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
ListGiftCards.url = (options?: RouteQueryOptions) => {
    return ListGiftCards.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
ListGiftCards.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListGiftCards.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
ListGiftCards.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListGiftCards.url(options),
    method: 'head',
})
export default ListGiftCards