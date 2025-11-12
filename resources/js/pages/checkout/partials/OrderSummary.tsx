import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { If } from '@/components/If';
import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';

interface OrderSummaryProps {
    order: App.Data.OrderData;
    subtotal: number;
    couponDiscount: number;
}

const OrderSummary = ({ order, subtotal, couponDiscount }: OrderSummaryProps) => {
    const orderItems = order.ordersItems;


    const getProductName = (product: any): string => {
        if (!product?.name) return '';
        if (typeof product.name === 'string') return product.name;
        if (typeof product.name === 'object' && product.name?.en) return product.name.en;
        return 'Unnamed Product';
    };

    const total = Math.max(0, subtotal - couponDiscount);
    return (
        <Card className="">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Order Summary
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {orderItems.map((orderItem) => (
                    <div key={orderItem.id} className="flex items-center gap-4">
                        <img
                            src={orderItem.product?.feature_image || '/placeholder.svg'}
                            alt={orderItem.product?.slug || 'Product'}
                            className="h-20 w-20 rounded-md object-cover"
                        />
                        <div className="flex-1">
                            <div className="flex items-center">
                                <h3 className="font-medium">{getProductName(orderItem.product)}</h3>
                                <If condition={orderItem.options && 'variant' in orderItem.options}>
                                    <Badge variant="outline" className="ml-2 border-gray-200 bg-gray-100 text-gray-800">
                                        Size: {(orderItem.options as any).variant}
                                    </Badge>
                                </If>
                            </div>
                            <p className="text-muted-foreground text-sm">Quantity: {orderItem.qty}</p>
                        </div>
                        <div className="text-right">
                            <p className={cn([
                                'font-medium',
                            ])}>${orderItem.total?.toFixed(2)}</p>
                        </div>
                    </div>
                ))}
                <Separator />
                <div className="space-y-1.5">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <If condition={order.coupon}>
                        <div className="flex justify-between text-green-600">
                            <span>Coupon: {order.coupon?.code}</span>
                            <span>
                                {order.coupon?.type === 'percentage_coupon'
                                    ? `-$${couponDiscount.toFixed(2)} (${order.coupon.amount}%)`
                                    : `-$${order.coupon?.amount.toFixed(2)}`}
                            </span>
                        </div>
                    </If>


                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax</span>
                        <span>Later</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span className={total === 0 ? 'text-green-600' : ''}>${total.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default OrderSummary;
