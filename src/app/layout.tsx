
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from '@/components/app-provider';
import { PaymentModal } from '@/components/payment-modal';
import { CartSheet } from '@/components/cart-sheet';

export const metadata: Metadata = {
  title: 'MarkPalace',
  description: 'Your Modern POS Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <AppProvider>
          {children}
          <CartSheet />
          <PaymentModal />
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
