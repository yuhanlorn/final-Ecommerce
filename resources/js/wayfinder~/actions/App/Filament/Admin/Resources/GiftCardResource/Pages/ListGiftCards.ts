import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::ListGiftCards
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
const ListGiftCards = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListGiftCards.url(options),
    method: 'get',
})

ListGiftCards.definition = {
    methods: ['get','head'],
    url: '\/admin\/gift-cards',
}

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::ListGiftCards
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
ListGiftCards.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListGiftCards.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::ListGiftCards
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
ListGiftCards.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListGiftCards.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::ListGiftCards
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
ListGiftCards.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListGiftCards.url(options),
    method: 'head',
})

export default ListGiftCards