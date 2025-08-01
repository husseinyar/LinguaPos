"use client";

import { AppProvider } from "@/components/app-provider";
import { Header } from "@/components/header";
import { ProductList } from "@/components/product-list";
import { CartSheet } from "@/components/cart-sheet";
import { PaymentModal } from "@/components/payment-modal";
import { useApp } from "@/hooks/use-app";

function LinguaPOS() {
  const { t } = useApp();
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <ProductList />
      </main>
      <CartSheet />
      <PaymentModal />
    </div>
  );
}


export default function Home() {
  return (
    <AppProvider>
      <LinguaPOS />
    </AppProvider>
  );
}
