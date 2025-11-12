import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/gift-cards',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::__invoke
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route '/admin/gift-cards'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const giftCards = {
    index: Object.assign(index, index),
}

export default giftCards