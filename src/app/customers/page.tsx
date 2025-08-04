
"use client";

import { useMemo, useState, useEffect } from "react";
import { MainLayout } from "@/components/main-layout";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Customer {
    email: string;
    name: string;
    orderCount: number;
    lastOrder: string;
}

function CustomerRow({ customer }: { customer: Customer }) {
    const [lastOrderDate, setLastOrderDate] = useState('');

    useEffect(() => {
        setLastOrderDate(new Date(customer.lastOrder).toLocaleDateString());
    }, [customer.lastOrder]);

    return (
        <TableRow>
            <TableCell>
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{customer.name}</span>
                </div>
            </TableCell>
            <TableCell>{customer.email}</TableCell>
            <TableCell className="text-center">{customer.orderCount}</TableCell>
            <TableCell>{lastOrderDate}</TableCell>
        </TableRow>
    )
}

export default function CustomersPage() {
  const { orders } = useApp();

  const customers = useMemo(() => {
    const customerMap = new Map<string, { email: string; name: string; orderCount: number; lastOrder: string }>();

    orders.forEach(order => {
      const email = order.customerEmail;
      if (customerMap.has(email)) {
        const existing = customerMap.get(email)!;
        existing.orderCount += 1;
        if (new Date(order.date) > new Date(existing.lastOrder)) {
          existing.lastOrder = order.date;
        }
      } else {
        // Extract a name from the email for display
        const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        customerMap.set(email, {
          email: email,
          name: name,
          orderCount: 1,
          lastOrder: order.date,
        });
      }
    });

    return Array.from(customerMap.values()).sort((a,b) => b.orderCount - a.orderCount);
  }, [orders]);

  return (
    <MainLayout>
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Customers</h1>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Customer List</CardTitle>
                </CardHeader>
                <CardContent>
                     {customers.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className="text-center">Total Orders</TableHead>
                                <TableHead>Last Order Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {customers.map((customer) => (
                                    <CustomerRow key={customer.email} customer={customer} />
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <p className="text-muted-foreground text-center py-8">No customer data available.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    </MainLayout>
  )
}
