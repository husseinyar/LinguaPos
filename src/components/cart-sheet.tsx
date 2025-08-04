
"use client";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { useApp } from "@/hooks/use-app";
import { ScrollArea } from "./ui/scroll-area";
import Image from "next/image";
import { MinusCircle, PlusCircle, Trash2, X, ScanLine } from "lucide-react";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { useState } from "react";

export function CartSheet() {
  const { isCartOpen, setCartOpen, cart, t, locale, updateCartQuantity, removeFromCart, cartTotal, handleCheckout, addProductByBarcode } = useApp();
  const [barcode, setBarcode] = useState('');

  const handleBarcodeScan = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addProductByBarcode(barcode);
      setBarcode('');
    }
  }
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
  }


  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="pr-6">
          <SheetTitle className="font-headline">{t('shoppingCart')}</SheetTitle>
        </SheetHeader>
        <div className="relative mt-4 mb-2">
            <ScanLine className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder={t('scanBarcodePlaceholder')}
                value={barcode}
                onChange={e => setBarcode(e.target.value)}
                onKeyDown={handleBarcodeScan}
                className="pl-10"
            />
        </div>
        {cart.length > 0 ? (
          <>
            <ScrollArea className="flex-1 pr-6 -mr-6">
              <div className="flex flex-col gap-4 py-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-start gap-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-md">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(item.discount_price || item.price)}</p>
                      <div className="mt-2 flex items-center justify-between">
                         <div className="flex items-center gap-2">
                           <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                               <MinusCircle className="h-4 w-4" />
                           </Button>
                           <span className="w-6 text-center">{item.quantity}</span>
                           <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                               <PlusCircle className="h-4 w-4" />
                           </Button>
                         </div>
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="h-4 w-4" />
                         </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto">
                <div className="w-full space-y-4">
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <span>{t('total')}</span>
                        <span>{formatCurrency(cartTotal)}</span>
                    </div>
                    <Button className="w-full" size="lg" onClick={handleCheckout}>
                        {t('checkout')}
                    </Button>
                </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-xl font-semibold">{t('emptyCart')}</h3>
            <p className="text-sm text-muted-foreground">{t('scanBarcode')}</p>
            <SheetClose asChild>
                <Button variant="outline">{t('continueShopping')}</Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
