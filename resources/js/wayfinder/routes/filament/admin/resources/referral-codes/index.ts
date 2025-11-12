import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/referral-codes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const referralCodes = {
    index: Object.assign(index, index),
}

export default referralCodes