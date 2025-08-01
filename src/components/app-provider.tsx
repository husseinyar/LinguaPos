"use client";

import React, { createContext, useState, useMemo, useCallback } from 'react';
import type { Locale, Product, CartItem, Order, OrderStatus } from '@/lib/types';
import { dummyProducts } from '@/lib/data';
import { getTranslator } from '@/lib/translations';
import { useToast } from "@/hooks/use-toast";

type TranslationFunction = ReturnType<typeof getTranslator>;

export interface AppContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationFunction;
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  restockProduct: (productId: number, amount: number) => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  isPaymentModalOpen: boolean;
  setPaymentModalOpen: (isOpen: boolean) => void;
  handleCheckout: () => void;
  handleSuccessfulPayment: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const [products, setProducts] = useState<Product[]>(dummyProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const { toast } = useToast();

  const t = useMemo(() => getTranslator(locale), [locale]);

  const addToCart = useCallback((product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const product = products.find(p => p.id === productId);
    if(product && quantity > product.stock) {
        toast({
            title: "Not enough stock",
            description: `Only ${product.stock} items available.`,
            variant: "destructive",
        })
        quantity = product.stock;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [products, removeFromCart, toast]);
  
  const restockProduct = useCallback((productId: number, amount: number) => {
    setProducts(prevProducts => prevProducts.map(p => p.id === productId ? {...p, stock: p.stock + amount} : p));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

  const handleSuccessfulPayment = useCallback(() => {
      // Simulate saving order to Firestore
      const newOrder: Order = {
          orderId: crypto.randomUUID(),
          customerEmail: 'customer@example.com', // Dummy email for now
          items: cart.map(item => item.id),
          total: cartTotal,
          status: 'pending'
      }
      console.log('Order created:', newOrder);

      setProducts(prevProducts => {
          const newProducts = [...prevProducts];
          cart.forEach(cartItem => {
              const productIndex = newProducts.findIndex(p => p.id === cartItem.id);
              if(productIndex !== -1) {
                  newProducts[productIndex].stock -= cartItem.quantity;
              }
          });
          return newProducts;
      });
      clearCart();
      setPaymentModalOpen(false);
      toast({
          title: t('paymentSuccessful'),
          description: t('paymentSuccessDescription'),
      });
  }, [cart, clearCart, t, toast, cartTotal]);

  const handleCheckout = useCallback(() => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setPaymentModalOpen(true);
  }, [cart.length]);
  

  const cartCount = useMemo(() => cart.reduce((count, item) => count + item.quantity, 0), [cart]);

  const value = useMemo(() => ({
    locale,
    setLocale,
    t,
    products,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    restockProduct,
    clearCart,
    cartCount,
    cartTotal,
    isCartOpen,
    setCartOpen,
    isPaymentModalOpen,
    setPaymentModalOpen,
    handleCheckout,
    handleSuccessfulPayment
  }), [
    locale, t, products, cart, addToCart, removeFromCart, updateCartQuantity, restockProduct, 
    clearCart, cartCount, cartTotal, isCartOpen, isPaymentModalOpen, handleCheckout, handleSuccessfulPayment
  ]);
  
  // Add handleSuccessfulPayment to value object to fix TS error
  (value as any).handleSuccessfulPayment = handleSuccessfulPayment;

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
