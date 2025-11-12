import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLayout, ArtworkLayout } from '@/layouts';
import { Link } from '@inertiajs/react';
import { CheckCircle, Package } from 'lucide-react';
import { ReactNode } from 'react';

const ThankYouPage = ({ order }: { order: App.Data.OrderData }) => {
    const getProductName = (product: any): string => {
        if (!product) return '';
        if (typeof product.name === 'string') return product.name;
        if (typeof product.name === 'object' && product.name?.en) return product.name.en;
        return 'Unnamed Product';
    };

    const subtotal = order.total + (order.discount || 0) - (order.shipping || 0) - (order.vat || 0);
    return (
        <div className="container mx-auto px-8 py-8 md:py-12 max-w-[80rem]">
            <Card className="mx-auto max-w-2xl shadow-lg">
                <CardHeader className="">
                    <div className="flex items-center space-x-3">
                        <CheckCircle size={40} className="text-green-500" />
                        <div>
                            <CardTitle className="text-2xl md:text-3xl">Thank You for Your Order!</CardTitle>
                            <CardDescription className="text-sm md:text-base">
                                Your order has been placed successfully.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                    <div>
                        <h3 className="mb-1 text-lg font-semibold">Order Confirmation #: {order.uuid}</h3>
                        <p className="text-muted-foreground text-sm">Date: {new Date(order.created_at).toLocaleDateString()}</p>
                    </div>

                    <div className="space-y-3 border-t border-b py-4">
                        <h4 className="text-md font-medium">Order Summary:</h4>
                        {order.ordersItems?.map((item) => (
                            <div key={item.id} className="flex items-start justify-between">
                                <div className="flex-grow">
                                    <p className="font-medium text-gray-800">
                                        {getProductName(item.product)} (x{item.qty})
                                    </p>
                                    {item.options && (
                                        <p className="text-muted-foreground text-xs">
                                            {/* Object.entries converts the object into an array of [key, value] pairs */}
                                            {Object.entries(item.options || {}).map(([optionName, optionValue], index) => (
                                                <span key={optionName}>
                                                    {optionName.charAt(0).toUpperCase() + optionName.slice(1)}: {String(optionValue)}
                                                    {/* Add a comma and space if it's not the last option */}
                                                    {index < Object.entries(item.options || {}).length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </p>
                                    )}
                                </div>
                                <p className="font-medium text-gray-700">${((item.price || 0) * (item.qty || 0)).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal:</span>
                            <span className="font-medium">${subtotal.toFixed(2)}</span>
                        </div>
                        {order.discount && order.discount > 0 ? (
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Discount:</span>
                                <span className="font-medium text-red-500">-${order.discount.toFixed(2)}</span>
                            </div>
                        ) : null}
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping:</span>
                            <span className="font-medium">${order.shipping?.toFixed(2) ?? '0.00'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Tax:</span>
                            <span className="font-medium">${order.vat?.toFixed(2) ?? '0.00'}</span>
                        </div>
                        <div className="mt-2 flex justify-between border-t pt-2 text-lg font-bold">
                            <span>Total:</span>
                            <span>${order.total.toFixed(2)}</span>
                        </div>
                    </div>


                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link href={route('home')}>
                            <Button variant="outline" className="w-full sm:w-auto">
                                <Package className="mr-2 h-4 w-4" /> Continue Shopping
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

ThankYouPage.layout = (page: ReactNode) => (
    <AppLayout>
        <ArtworkLayout children={page} />
    </AppLayout>
);

export default ThankYouPage;
