
"use client";

import React, { createContext, useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Company, Product, Transaction, UserAccount, Locale, Order, OrderStatus, CartItem } from '@/lib/types';
import { mockData, mockOrders } from '@/lib/data';
import { useToast } from "@/components/ui/use-toast";
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"
import { getTranslator } from '@/lib/translations';


export interface AppContextType {
  // Data
  companies: Company[];
  currentCompany: Company | null;
  products: Product[];
  transactions: Transaction[];
  accounts: UserAccount[];
  orders: Order[];
  
  // State
  isLoading: boolean;
  locale: Locale;
  isCartOpen: boolean;
  isPaymentModalOpen: boolean;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  lastCompletedOrder: Order | null;
  
  // Translation
  t: (key: any) => string;

  // Functions
  setCurrentCompanyById: (companyId: string, redirect?: boolean) => void;
  login: (email: string) => boolean;
  logout: () => void;
  setLocale: (locale: Locale) => void;
  setCartOpen: (isOpen: boolean) => void;
  addToCart: (product: Product) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  restockProduct: (productId: string, quantity: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setPaymentModalOpen: (isOpen: boolean) => void;
  handleCheckout: () => void;
  handleSuccessfulPayment: () => void;
  addProductByBarcode: (barcode: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'productName' | 'quantity'>) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

function AppStateProvider({ children }: { children: React.ReactNode }) {
  // Core Data State
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  
  // UI and Session State
  const [isLoading, setIsLoading] = useState(true);
  const [locale, setLocale] = useState<Locale>('en');
  const [isCartOpen, setCartOpen] = useState(false);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const cartCount = useMemo(() => cart.reduce((count, item) => count + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.discount_price || item.price) * item.quantity, 0), [cart]);

  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const t = useMemo(() => getTranslator(locale), [locale]);

  const setCurrentCompanyById = useCallback((companyId: string, redirect = true) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const company = mockData.companies.find(c => c.id === companyId);
      if (company) {
        setCurrentCompany(company);
        setProducts(mockData.products[companyId] || []);
        setTransactions(mockData.transactions[companyId] || []);
        setCart([]); // Clear cart when switching companies
        localStorage.setItem('companyId', companyId);
        if (redirect) {
          router.push('/dashboard');
        }
      } else {
        toast({ title: "Company not found", variant: "destructive" });
      }
      setIsLoading(false);
    }, 500);
  }, [router, toast]);

  useEffect(() => {
    // Simulate loading data and checking auth state
    const companyId = localStorage.getItem('companyId');
    if (companyId) {
      setCurrentCompanyById(companyId, false); // don't redirect
    } else {
       setIsLoading(false);
    }
  }, [setCurrentCompanyById]);

  useEffect(() => {
    // Redirect if not logged in and not on login page
    if (!isLoading && !currentCompany && pathname !== '/') {
        router.push('/');
    }
  }, [currentCompany, pathname, isLoading, router]);

  const login = useCallback((email: string): boolean => {
    const account = mockData.accounts.find(acc => acc.email.toLowerCase() === email.toLowerCase());
    if (account) {
        setCurrentCompanyById(account.companyId, true);
        return true;
    }
    toast({ title: "Account not found", description: "Please check the email and try again.", variant: "destructive" });
    return false;
  }, [setCurrentCompanyById, toast]);

  const logout = useCallback(() => {
    setCurrentCompany(null);
    setProducts([]);
    setTransactions([]);
    localStorage.removeItem('companyId');
    router.push('/');
  }, [router]);

  const addToCart = useCallback((product: Product) => {
    if (product.stock <= 0) {
      toast({ title: t('outOfStock'), variant: 'destructive' });
      return;
    }
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    toast({ title: t('productAdded') });
  }, [t, toast]);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    setCart(prevCart => {
      if (quantity <= 0) {
        return prevCart.filter(item => item.id !== productId);
      }
      return prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);
  
  const restockProduct = useCallback((productId: string, restockQuantity: number) => {
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === productId ? { ...p, stock: p.stock + restockQuantity } : p
      )
    );
    toast({ title: 'Product Restocked', description: `Added ${restockQuantity} units.` });
  }, [toast]);
  
  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
      setOrders(prevOrders => 
        prevOrders.map(o => o.orderId === orderId ? { ...o, status } : o)
      );
  }, []);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setPaymentModalOpen(true);
  };
  
  const handleSuccessfulPayment = () => {
    const newOrder: Order = {
      orderId: `ORD-${Date.now()}`,
      customerEmail: 'customer@example.com', // Placeholder
      items: cart,
      total: cartTotal,
      status: 'pending',
      date: new Date().toISOString(),
    };

    // Update stock
    setProducts(prevProducts =>
      prevProducts.map(p => {
        const cartItem = cart.find(item => item.id === p.id);
        if (cartItem) {
          return { ...p, stock: p.stock - cartItem.quantity };
        }
        return p;
      })
    );

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    setLastCompletedOrder(newOrder);
    clearCart();
    // No need to close modal here, it switches to success state
  };
  
  const addProductByBarcode = useCallback((barcode: string) => {
    // In a real app, you'd have barcodes on products
    // Here we'll just use the product ID as a "barcode"
    const product = products.find(p => p.id === barcode);
    if (product) {
        addToCart(product);
    } else {
        toast({ title: t('productNotFound'), variant: 'destructive' });
    }
  }, [products, addToCart, t, toast]);
  
  const addTransaction = useCallback((transaction: Omit<Transaction, 'id' | 'productName' | 'quantity'>) => {
    const newTransaction: Transaction = {
      id: `tx-${crypto.randomUUID()}`,
      ...transaction
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);


  const value = useMemo(() => ({
    // Data
    companies: mockData.companies,
    currentCompany,
    products,
    transactions,
    accounts: mockData.accounts,
    orders,
    
    // State
    isLoading,
    locale,
    isCartOpen,
    isPaymentModalOpen,
    cart,
    cartCount,
    cartTotal,
    lastCompletedOrder,
    
    // Translation
    t,

    // Functions
    setCurrentCompanyById,
    login,
    logout,
    setLocale,
    setCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    restockProduct,
    updateOrderStatus,
    setPaymentModalOpen,
    handleCheckout,
    handleSuccessfulPayment,
    addProductByBarcode,
    addTransaction,
  }), [
    currentCompany, products, transactions, orders, isLoading, locale,
    isCartOpen, isPaymentModalOpen, cart, cartCount, cartTotal, lastCompletedOrder, t,
    setCurrentCompanyById, login, logout, setLocale, setCartOpen, addToCart,
    updateCartQuantity, removeFromCart, restockProduct, updateOrderStatus,
    setPaymentModalOpen, handleCheckout, handleSuccessfulPayment, addProductByBarcode,
    addTransaction
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function AppProvider({ children, ...props }: ThemeProviderProps) {
    return (
        <NextThemesProvider {...props} attribute="class" defaultTheme="system" enableSystem>
            <AppStateProvider>{children}</AppStateProvider>
        </NextThemesProvider>
    )
}
