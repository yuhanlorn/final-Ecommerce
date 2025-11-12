import IndexController from './IndexController'
import OrderController from './OrderController'
import ThemeController from './ThemeController'
import ArtworkController from './ArtworkController'
import CartController from './CartController'
import CheckoutController from './CheckoutController'
import SubscribeController from './SubscribeController'
import AccountController from './AccountController'
import ClientApiController from './ClientApiController'
import Settings from './Settings'
import Auth from './Auth'
const Controllers = {
    IndexController: Object.assign(IndexController, IndexController),
OrderController: Object.assign(OrderController, OrderController),
ThemeController: Object.assign(ThemeController, ThemeController),
ArtworkController: Object.assign(ArtworkController, ArtworkController),
CartController: Object.assign(CartController, CartController),
CheckoutController: Object.assign(CheckoutController, CheckoutController),
SubscribeController: Object.assign(SubscribeController, SubscribeController),
AccountController: Object.assign(AccountController, AccountController),
ClientApiController: Object.assign(ClientApiController, ClientApiController),
Settings: Object.assign(Settings, Settings),
Auth: Object.assign(Auth, Auth),
}

export default Controllers