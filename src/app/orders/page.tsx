
"use client";

import { AppProvider } from "@/components/app-provider";
import { OrdersPage } from "@/components/orders-page";

export default function Orders() {
  return (
    <AppProvider>
      <OrdersPage />
    </AppProvider>
  );
}
