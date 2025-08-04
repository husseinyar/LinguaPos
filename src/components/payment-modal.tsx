
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/hooks/use-app";
import { Loader2, CheckCircle, Printer } from "lucide-react";
import type { Order } from "@/lib/types";

export function PaymentModal() {
  const { isPaymentModalOpen, setPaymentModalOpen, t, handleSuccessfulPayment, lastCompletedOrder, locale } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state on close
      setTimeout(() => {
          setIsProcessing(false);
          setIsSuccess(false);
      }, 500);
    }
    setPaymentModalOpen(open);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      handleSuccessfulPayment();
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000); // Simulate network delay
  };

  const handleFinish = () => {
    setPaymentModalOpen(false);
  }

  const handlePrintReceipt = () => {
    if (!lastCompletedOrder) return;
    
    const receiptWindow = window.open('', '_blank');
    if(receiptWindow) {
      receiptWindow.document.write(generateReceiptHtml(lastCompletedOrder, t, locale));
      receiptWindow.document.close();
      receiptWindow.print();
    }
  };

  return (
    <Dialog open={isPaymentModalOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        {!isSuccess ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline">{t('paymentModalTitle')}</DialogTitle>
              <DialogDescription>{t('paymentModalDescription')}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  {t('phoneNumber')}
                </Label>
                <Input id="phone" defaultValue="+254 7" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full" onClick={handlePayment} disabled={isProcessing}>
                {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isProcessing ? t('processingPayment') : t('payNow')}
              </Button>
            </DialogFooter>
          </>
        ) : (
           <>
            <DialogHeader className="items-center text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mb-4"/>
              <DialogTitle className="font-headline">{t('paymentSuccessful')}</DialogTitle>
              <DialogDescription>{t('paymentSuccessDescription')}</DialogDescription>
            </DialogHeader>
            <DialogFooter className="sm:justify-start gap-2">
               <Button className="w-full" onClick={handlePrintReceipt}>
                <Printer className="mr-2" />
                {t('printReceipt')}
              </Button>
              <Button className="w-full" onClick={handleFinish} variant="outline">
                {t('close')}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
}


function generateReceiptHtml(order: Order, t: Function, locale: string) {
    const itemsHtml = order.items.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${formatCurrency(item.discount_price || item.price)}</td>
            <td>${formatCurrency((item.discount_price || item.price) * item.quantity)}</td>
        </tr>
    `).join('');

    return `
        <html>
            <head>
                <title>Receipt ${order.orderId}</title>
                <style>
                    body { font-family: 'PT Sans', sans-serif; margin: 2rem; }
                    table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .header { text-align: center; margin-bottom: 2rem; }
                    .total { font-weight: bold; font-size: 1.2rem; margin-top: 1rem; text-align: right; }
                    @media print {
                        body { margin: 0; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${t('appName')}</h1>
                    <p>Order ID: ${order.orderId}</p>
                    <p>Date: ${new Date(order.date).toLocaleString()}</p>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>
                <div class="total">
                    ${t('total')}: ${formatCurrency(order.total)}
                </div>
            </body>
        </html>
    `;
}
