import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AccountController::index
 * @see app/Http/Controllers/AccountController.php:32
 * @route '/account'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/account',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::index
 * @see app/Http/Controllers/AccountController.php:32
 * @route '/account'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::index
 * @see app/Http/Controllers/AccountController.php:32
 * @route '/account'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::index
 * @see app/Http/Controllers/AccountController.php:32
 * @route '/account'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
export const subscription = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscription.url(options),
    method: 'get',
})

subscription.definition = {
    methods: ["get","head"],
    url: '/account/subscription',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.url = (options?: RouteQueryOptions) => {
    return subscription.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscription.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::subscription
 * @see app/Http/Controllers/AccountController.php:46
 * @route '/account/subscription'
 */
subscription.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: subscription.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
export const security = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})

security.definition = {
    methods: ["get","head"],
    url: '/account/security',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.url = (options?: RouteQueryOptions) => {
    return security.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: security.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::security
 * @see app/Http/Controllers/AccountController.php:82
 * @route '/account/security'
 */
security.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: security.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::updateProfile
 * @see app/Http/Controllers/AccountController.php:196
 * @route '/account/update'
 */
export const updateProfile = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateProfile.url(options),
    method: 'post',
})

updateProfile.definition = {
    methods: ["post"],
    url: '/account/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AccountController::updateProfile
 * @see app/Http/Controllers/AccountController.php:196
 * @route '/account/update'
 */
updateProfile.url = (options?: RouteQueryOptions) => {
    return updateProfile.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::updateProfile
 * @see app/Http/Controllers/AccountController.php:196
 * @route '/account/update'
 */
updateProfile.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateProfile.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AccountController::updatePassword
 * @see app/Http/Controllers/AccountController.php:224
 * @route '/account/password'
 */
export const updatePassword = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePassword.url(options),
    method: 'post',
})

updatePassword.definition = {
    methods: ["post"],
    url: '/account/password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AccountController::updatePassword
 * @see app/Http/Controllers/AccountController.php:224
 * @route '/account/password'
 */
updatePassword.url = (options?: RouteQueryOptions) => {
    return updatePassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::updatePassword
 * @see app/Http/Controllers/AccountController.php:224
 * @route '/account/password'
 */
updatePassword.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePassword.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
export const addresses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})

addresses.definition = {
    methods: ["get","head"],
    url: '/account/addresses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.url = (options?: RouteQueryOptions) => {
    return addresses.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AccountController::addresses
 * @see app/Http/Controllers/AccountController.php:92
 * @route '/account/addresses'
 */
addresses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: addresses.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AccountController::storeAddress
 * @see app/Http/Controllers/AccountController.php:107
 * @route '/account/addresses'
 */
export const storeAddress = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAddress.url(options),
    method: 'post',
})

storeAddress.definition = {
    methods: ["post"],
    url: '/account/addresses',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AccountController::storeAddress
 * @see app/Http/Controllers/AccountController.php:107
 * @route '/account/addresses'
 */
storeAddress.url = (options?: RouteQueryOptions) => {
    return storeAddress.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::storeAddress
 * @see app/Http/Controllers/AccountController.php:107
 * @route '/account/addresses'
 */
storeAddress.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAddress.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AccountController::updateAddress
 * @see app/Http/Controllers/AccountController.php:132
 * @route '/account/addresses/{id}'
 */
export const updateAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAddress.url(args, options),
    method: 'put',
})

updateAddress.definition = {
    methods: ["put"],
    url: '/account/addresses/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\AccountController::updateAddress
 * @see app/Http/Controllers/AccountController.php:132
 * @route '/account/addresses/{id}'
 */
updateAddress.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return updateAddress.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::updateAddress
 * @see app/Http/Controllers/AccountController.php:132
 * @route '/account/addresses/{id}'
 */
updateAddress.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAddress.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\AccountController::deleteAddress
 * @see app/Http/Controllers/AccountController.php:160
 * @route '/account/addresses/{id}'
 */
export const deleteAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteAddress.url(args, options),
    method: 'delete',
})

deleteAddress.definition = {
    methods: ["delete"],
    url: '/account/addresses/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AccountController::deleteAddress
 * @see app/Http/Controllers/AccountController.php:160
 * @route '/account/addresses/{id}'
 */
deleteAddress.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return deleteAddress.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::deleteAddress
 * @see app/Http/Controllers/AccountController.php:160
 * @route '/account/addresses/{id}'
 */
deleteAddress.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteAddress.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\AccountController::setDefaultAddress
 * @see app/Http/Controllers/AccountController.php:178
 * @route '/account/addresses/{id}/default'
 */
export const setDefaultAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setDefaultAddress.url(args, options),
    method: 'post',
})

setDefaultAddress.definition = {
    methods: ["post"],
    url: '/account/addresses/{id}/default',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AccountController::setDefaultAddress
 * @see app/Http/Controllers/AccountController.php:178
 * @route '/account/addresses/{id}/default'
 */
setDefaultAddress.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return setDefaultAddress.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AccountController::setDefaultAddress
 * @see app/Http/Controllers/AccountController.php:178
 * @route '/account/addresses/{id}/default'
 */
setDefaultAddress.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setDefaultAddress.url(args, options),
    method: 'post',
})
const AccountController = { index, subscription, security, updateProfile, updatePassword, addresses, storeAddress, updateAddress, deleteAddress, setDefaultAddress }

export default AccountController