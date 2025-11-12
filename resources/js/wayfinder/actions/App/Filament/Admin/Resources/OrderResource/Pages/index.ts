import ListOrders from './ListOrders'
import CreateOrder from './CreateOrder'
import EditOrder from './EditOrder'
import ViewOrder from './ViewOrder'
const Pages = {
    ListOrders: Object.assign(ListOrders, ListOrders),
CreateOrder: Object.assign(CreateOrder, CreateOrder),
EditOrder: Object.assign(EditOrder, EditOrder),
ViewOrder: Object.assign(ViewOrder, ViewOrder),
}

export default Pages