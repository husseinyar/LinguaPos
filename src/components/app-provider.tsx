"use client";

import React, { createContext, useState, useMemo, useCallback, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Company, Product, Transaction, UserAccount } from '@/lib/types';
import { mockData } from '@/lib/data';
import { useToast } from "@/components/ui/use-toast";
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"


export interface AppContextType {
  companies: Company[];
  currentCompany: Company | null;
  setCurrentCompanyById: (companyId: string, redirect?: boolean) => void;
  products: Product[];
  transactions: Transaction[];
  accounts: UserAccount[];
  login: (email: string) => boolean;
  logout: () => void;
  isLoading: boolean;
}

export const AppContext = createContext<AppContextType | null>(null);

function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const setCurrentCompanyById = useCallback((companyId: string, redirect = true) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const company = mockData.companies.find(c => c.id === companyId);
      if (company) {
        setCurrentCompany(company);
        setProducts(mockData.products[companyId] || []);
        setTransactions(mockData.transactions[companyId] || []);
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
        setCurrentCompanyById(account.companyId);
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

  const value = useMemo(() => ({
    companies: mockData.companies,
    currentCompany,
    setCurrentCompanyById,
    products,
    transactions,
    accounts: mockData.accounts,
    login,
    logout,
    isLoading,
  }), [
    currentCompany, products, transactions, login, logout, isLoading, setCurrentCompanyById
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
