
"use client";

import React, { createContext, useState, useMemo, useCallback } from 'react';
import type { Locale, Product, CartItem, Order, OrderStatus } from '@/lib/types';
import { dummyProducts } from '@/lib/data';
import { getTranslator } from '@/lib/translations';
import { useToast } from "@/components/ui/use-toast";

type TranslationFunction = ReturnType<typeof getTranslator>;

const dummyOrders: Order[] = [
    { orderId: 'ord-123', customerEmail: 'alice@example.com', items: [], total: 23, status: 'pending', date: new Date() },
    { orderId: 'ord-124', customerEmail: 'bob@example.com', items: [], total: 130, status: 'shipped', date: new Date() },
    { orderId: 'ord-125', customerEmail: 'charlie@example.com', items: [], total: 20, status: 'delivered', date: new Date() },
];

export interface AppContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationFunction;
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  restockProduct: (productId: string, amount: number) => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  isPaymentModalOpen: boolean;
  setPaymentModalOpen: (isOpen: boolean) => void;
  handleCheckout: () => void;
  handleSuccessfulPayment: (lastOrder: Order) => void;
  orders: Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProductByBarcode: (barcode: string) => void;
  lastCompletedOrder: Order | null;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const [products, setProducts] = useState<Product[]>(dummyProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(dummyOrders);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  const t = useMemo(() => getTranslator(locale), [locale]);

  const addToCart = useCallback((product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        if(existingItem.quantity < product.stock) {
            return prevCart.map((item) =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
        } else {
            toast({
                title: "Not enough stock",
                description: `Only ${product.stock} items available.`,
                variant: "destructive",
            })
            return prevCart;
        }
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }, [toast]);

  const addProductByBarcode = useCallback((barcode: string) => {
    const product = products.find(p => p.barcode === barcode);
    if(product) {
        addToCart(product);
        toast({
            title: t('productAdded'),
            description: product.name,
        });
    } else {
        toast({
            title: t('productNotFound'),
            description: `No product found with barcode: ${barcode}`,
            variant: "destructive",
        })
    }
  }, [products, addToCart, toast, t]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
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
  
  const restockProduct = useCallback((productId: string, amount: number) => {
    setProducts(prevProducts => prevProducts.map(p => p.id === productId ? {...p, stock: p.stock + amount} : p));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.discount_price || item.price) * item.quantity, 0), [cart]);

  const handleSuccessfulPayment = useCallback(() => {
      const newOrder: Order = {
          orderId: `ord-${crypto.randomUUID().slice(0,8)}`,
          customerEmail: 'customer@example.com',
          items: cart,
          total: cartTotal,
          status: 'pending',
          date: new Date(),
      }
      setOrders(prevOrders => [newOrder, ...prevOrders]);
      setLastCompletedOrder(newOrder);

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
  
  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prevOrders => prevOrders.map(o => o.orderId === orderId ? {...o, status} : o));
  }, []);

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
    handleSuccessfulPayment,
    orders,
    updateOrderStatus,
    addProductByBarcode,
    lastCompletedOrder,
  }), [
    locale, t, products, cart, addToCart, removeFromCart, updateCartQuantity, restockProduct, 
    clearCart, cartCount, cartTotal, isCartOpen, isPaymentModalOpen, handleCheckout, handleSuccessfulPayment,
    orders, updateOrderStatus, addProductByBarcode, lastCompletedOrder
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
