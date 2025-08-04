"use client";

import { MainLayout } from "@/components/main-layout";
import { ProductList } from "@/components/product-list";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function POSPage() {
  const { setCartOpen, cartCount } = useApp();

  return (
    <MainLayout>
        <div className="flex justify-between items-center mb-6">
             <h1 className="text-3xl font-bold">Point of Sale</h1>
             <Button onClick={() => setCartOpen(true)} className="relative">
                <ShoppingCart className="mr-2 h-5 w-5" />
                View Cart
                {cartCount > 0 && (
                    <Badge variant="destructive" className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full p-1 text-xs">
                        {cartCount}
                    </Badge>
                )}
            </Button>
        </div>
        <ProductList />
    </MainLayout>
  )
}
