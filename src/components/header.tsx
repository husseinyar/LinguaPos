
"use client";
import { Book, ShoppingCart, ClipboardList, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "./language-toggle";
import { useApp } from "@/hooks/use-app";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export function Header() {
  const { t, setCartOpen, cartCount } = useApp();

  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-primary"
                    >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
                <h1 className="text-xl font-bold text-primary sm:text-2xl font-headline">
                    {t('appName')}
                </h1>
            </Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageToggle />
           <Button variant="ghost" size="icon" asChild>
                <Link href="/accounting">
                    <Book className="h-5 w-5" />
                    <span className="sr-only">{t('accounting')}</span>
                </Link>
            </Button>
             <Button variant="ghost" size="icon" asChild>
                <Link href="/orders">
                    <ClipboardList className="h-5 w-5" />
                    <span className="sr-only">{t('orders')}</span>
                </Link>
            </Button>
             <Button variant="ghost" size="icon" asChild>
                <Link href="/hr">
                    <Users className="h-5 w-5" />
                    <span className="sr-only">{t('hrManagement')}</span>
                </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <Link href="/documents">
                    <FileText className="h-5 w-5" />
                    <span className="sr-only">{t('documents')}</span>
                </Link>
            </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCartOpen(true)}
            aria-label={t('cart')}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge variant="destructive" className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full p-1 text-xs">
                {cartCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
