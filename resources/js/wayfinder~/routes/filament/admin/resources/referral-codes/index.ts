
import { queryParams, type QueryParams } from './../../../../../wayfinder'

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::index
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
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
    url: '\/admin\/referral-codes',
}

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::index
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
index.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return index.definition.url + queryParams(options)
}

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::index
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
index.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(options),
    method: 'get',
})

/**
 * @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::index
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route /admin/referral-codes
 */
index.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(options),
    method: 'head',
})

const referralCodes = {
    index,
}

export default referralCodes