
"use client";

import { useApp } from "@/hooks/use-app";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import type { Order, OrderStatus } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function OrdersPage() {
  const { t, orders, updateOrderStatus } = useApp();

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
  }


  return (
    <div className="flex min-h-screen w-full flex-col">
       <Header />
       <main className="flex-1 p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold font-headline">
                {t("orders")}
                </h1>
            </div>
            <Card>
                <CardHeader>
                <CardTitle>{t("allOrders")}</CardTitle>
                </CardHeader>
                <CardContent>
                {orders.length > 0 ? (
                    <div className="text-left text-sm space-y-4">
                    {orders.map((order) => (
                        <div
                        key={order.orderId}
                        className="p-4 border rounded-lg grid grid-cols-2 md:grid-cols-4 gap-4 items-center"
                        >
                        <div>
                            <p className="font-semibold text-muted-foreground">{t("orderId")}</p>
                            <p className="font-mono text-xs">{order.orderId}</p>
                            <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="font-semibold text-muted-foreground">{t("customerEmail")}</p>
                            <p>{order.customerEmail}</p>
                        </div>
                        <div>
                            <p className="font-semibold text-muted-foreground">{t("total")}</p>
                            <p>{formatCurrency(order.total)}</p>
                            <p className="text-xs text-muted-foreground">{order.items.length} items</p>
                        </div>
                        <div>
                            <p className="font-semibold text-muted-foreground">{t("status")}</p>
                            <Select
                            value={order.status}
                            onValueChange={(value) =>
                                handleStatusChange(order.orderId, value as OrderStatus)
                            }
                            >
                            <SelectTrigger className="w-full md:w-auto">
                                <SelectValue placeholder={t("status")} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">{t("pending")}</SelectItem>
                                <SelectItem value="shipped">{t("shipped")}</SelectItem>
                                <SelectItem value="delivered">{t("delivered")}</SelectItem>
                            </SelectContent>
                            </Select>
                        </div>
                        </div>
                    ))}
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-12">
                    {t("noOrders")}
                    </div>
                )}
                </CardContent>
            </Card>
        </main>
    </div>
  );
}

