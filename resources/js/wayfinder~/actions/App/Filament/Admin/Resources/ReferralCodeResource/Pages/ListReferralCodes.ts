import { queryParams, type QueryParams } from './../../../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::ListReferralCodes
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
const ListReferralCodes = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListReferralCodes.url(options),
    method: 'get',
})

ListReferralCodes.definition = {
    methods: ['get','head'],
    url: '\/admin\/referral-codes',
}

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::ListReferralCodes
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
ListReferralCodes.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return ListReferralCodes.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::ListReferralCodes
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
ListReferralCodes.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: ListReferralCodes.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::ListReferralCodes
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
ListReferralCodes.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: ListReferralCodes.url(options),
    method: 'head',
})

export default ListReferralCodes