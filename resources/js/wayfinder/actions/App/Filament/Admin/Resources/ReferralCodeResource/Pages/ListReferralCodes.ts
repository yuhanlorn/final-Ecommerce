import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
const ListReferralCodes = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListReferralCodes.url(options),
    method: 'get',
})

ListReferralCodes.definition = {
    methods: ["get","head"],
    url: '/admin/referral-codes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
ListReferralCodes.url = (options?: RouteQueryOptions) => {
    return ListReferralCodes.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
ListReferralCodes.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListReferralCodes.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Admin\Resources\ReferralCodeResource\Pages\ListReferralCodes::__invoke
 * @see app/Filament/Admin/Resources/ReferralCodeResource/Pages/ListReferralCodes.php:7
 * @route '/admin/referral-codes'
 */
ListReferralCodes.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListReferralCodes.url(options),
    method: 'head',
})
export default ListReferralCodes