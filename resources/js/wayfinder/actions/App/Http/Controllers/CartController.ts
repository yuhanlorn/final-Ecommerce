import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/cart',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CartController::show
 * @see app/Http/Controllers/CartController.php:28
 * @route '/cart'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
export const add = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

add.definition = {
    methods: ["post"],
    url: '/cart/add',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
add.url = (options?: RouteQueryOptions) => {
    return add.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::add
 * @see app/Http/Controllers/CartController.php:41
 * @route '/cart/add'
 */
add.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
export const deleteMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

deleteMethod.definition = {
    methods: ["post"],
    url: '/cart/delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
deleteMethod.url = (options?: RouteQueryOptions) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::deleteMethod
 * @see app/Http/Controllers/CartController.php:78
 * @route '/cart/delete'
 */
deleteMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
export const addresses = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})

addresses.definition = {
    methods: ["get","head"],
    url: '/cart/addresses',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.url = (options?: RouteQueryOptions) => {
    return addresses.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: addresses.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CartController::addresses
 * @see app/Http/Controllers/CartController.php:101
 * @route '/cart/addresses'
 */
addresses.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: addresses.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CartController::storeAddress
 * @see app/Http/Controllers/CartController.php:117
 * @route '/cart/addresses'
 */
export const storeAddress = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAddress.url(options),
    method: 'post',
})

storeAddress.definition = {
    methods: ["post"],
    url: '/cart/addresses',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::storeAddress
 * @see app/Http/Controllers/CartController.php:117
 * @route '/cart/addresses'
 */
storeAddress.url = (options?: RouteQueryOptions) => {
    return storeAddress.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CartController::storeAddress
 * @see app/Http/Controllers/CartController.php:117
 * @route '/cart/addresses'
 */
storeAddress.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAddress.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CartController::updateAddress
 * @see app/Http/Controllers/CartController.php:143
 * @route '/cart/addresses/{id}'
 */
export const updateAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAddress.url(args, options),
    method: 'put',
})

updateAddress.definition = {
    methods: ["put"],
    url: '/cart/addresses/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\CartController::updateAddress
 * @see app/Http/Controllers/CartController.php:143
 * @route '/cart/addresses/{id}'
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
* @see \App\Http\Controllers\CartController::updateAddress
 * @see app/Http/Controllers/CartController.php:143
 * @route '/cart/addresses/{id}'
 */
updateAddress.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAddress.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\CartController::deleteAddress
 * @see app/Http/Controllers/CartController.php:172
 * @route '/cart/addresses/{id}'
 */
export const deleteAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteAddress.url(args, options),
    method: 'delete',
})

deleteAddress.definition = {
    methods: ["delete"],
    url: '/cart/addresses/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\CartController::deleteAddress
 * @see app/Http/Controllers/CartController.php:172
 * @route '/cart/addresses/{id}'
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
* @see \App\Http\Controllers\CartController::deleteAddress
 * @see app/Http/Controllers/CartController.php:172
 * @route '/cart/addresses/{id}'
 */
deleteAddress.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteAddress.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\CartController::setDefaultAddress
 * @see app/Http/Controllers/CartController.php:190
 * @route '/cart/addresses/{id}/default'
 */
export const setDefaultAddress = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setDefaultAddress.url(args, options),
    method: 'post',
})

setDefaultAddress.definition = {
    methods: ["post"],
    url: '/cart/addresses/{id}/default',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CartController::setDefaultAddress
 * @see app/Http/Controllers/CartController.php:190
 * @route '/cart/addresses/{id}/default'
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
* @see \App\Http\Controllers\CartController::setDefaultAddress
 * @see app/Http/Controllers/CartController.php:190
 * @route '/cart/addresses/{id}/default'
 */
setDefaultAddress.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: setDefaultAddress.url(args, options),
    method: 'post',
})
const CartController = { show, add, deleteMethod, addresses, storeAddress, updateAddress, deleteAddress, setDefaultAddress, delete: deleteMethod }

export default CartController