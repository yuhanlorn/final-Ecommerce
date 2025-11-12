
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::index
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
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
    url: '\/admin\/gift-cards',
}

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::index
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::index
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\GiftCardResource\Pages\ListGiftCards::index
 * @see app/Filament/Admin/Resources/GiftCardResource/Pages/ListGiftCards.php:7
 * @route /admin/gift-cards
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const giftCards = {
    index,
}

export default giftCards