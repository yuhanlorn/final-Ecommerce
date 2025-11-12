import carts from './carts'
import categories from './categories'
import coupons from './coupons'
import giftCards from './gift-cards'
import orders from './orders'
import products from './products'
import referralCodes from './referral-codes'
import shield from './shield'
import shippings from './shippings'
import shippingRules from './shipping-rules'
import shippingVendors from './shipping-vendors'
import users from './users'
const resources = {
    carts: Object.assign(carts, carts),
categories: Object.assign(categories, categories),
coupons: Object.assign(coupons, coupons),
giftCards: Object.assign(giftCards, giftCards),
orders: Object.assign(orders, orders),
products: Object.assign(products, products),
referralCodes: Object.assign(referralCodes, referralCodes),
shield: Object.assign(shield, shield),
shippings: Object.assign(shippings, shippings),
shippingRules: Object.assign(shippingRules, shippingRules),
shippingVendors: Object.assign(shippingVendors, shippingVendors),
users: Object.assign(users, users),
}

export default resources