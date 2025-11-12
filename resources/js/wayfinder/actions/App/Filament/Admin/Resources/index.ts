import CartResource from './CartResource'
import CategoryResource from './CategoryResource'
import CouponResource from './CouponResource'
import GiftCardResource from './GiftCardResource'
import OrderResource from './OrderResource'
import ProductResource from './ProductResource'
import ReferralCodeResource from './ReferralCodeResource'
import RoleResource from './RoleResource'
import ShippingResource from './ShippingResource'
import ShippingRuleResource from './ShippingRuleResource'
import ShippingVendorResource from './ShippingVendorResource'
import UserResource from './UserResource'
const Resources = {
    CartResource: Object.assign(CartResource, CartResource),
CategoryResource: Object.assign(CategoryResource, CategoryResource),
CouponResource: Object.assign(CouponResource, CouponResource),
GiftCardResource: Object.assign(GiftCardResource, GiftCardResource),
OrderResource: Object.assign(OrderResource, OrderResource),
ProductResource: Object.assign(ProductResource, ProductResource),
ReferralCodeResource: Object.assign(ReferralCodeResource, ReferralCodeResource),
RoleResource: Object.assign(RoleResource, RoleResource),
ShippingResource: Object.assign(ShippingResource, ShippingResource),
ShippingRuleResource: Object.assign(ShippingRuleResource, ShippingRuleResource),
ShippingVendorResource: Object.assign(ShippingVendorResource, ShippingVendorResource),
UserResource: Object.assign(UserResource, UserResource),
}

export default Resources