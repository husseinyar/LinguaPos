
"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/hooks/use-app";
import { Loader2, CheckCircle, Printer } from "lucide-react";
import type { Order } from "@/lib/types";
import dynamic from 'next/dynamic';
import { ClientReceiptPDF } from "./receipt-pdf";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

export function PaymentModal() {
  const { isPaymentModalOpen, setPaymentModalOpen, t, handleSuccessfulPayment, lastCompletedOrder, currentCompany } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');

  useEffect(() => {
    if (currentCompany?.country === 'KE') {
      setPaymentMethod('mpesa');
    } else if (currentCompany?.country === 'SO') {
      setPaymentMethod('zaad');
    }
  }, [currentCompany]);

  const onOpenChange = (open: boolean) => {
    if (!open) {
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
      receiptWindow.document.write(generateReceiptHtml(lastCompletedOrder, t));
      receiptWindow.document.close();
      receiptWindow.print();
    }
  };

  const renderPaymentFields = () => {
    if (currentCompany?.country === 'KE') {
      return (
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="phone" className="text-right">
            {t('phoneNumber')}
          </Label>
          <Input id="phone" defaultValue="+254 7" className="col-span-3" />
        </div>
      );
    }
    if (currentCompany?.country === 'SO') {
      return (
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-4">
          <div>
            <RadioGroupItem value="zaad" id="zaad" className="peer sr-only" />
            <Label htmlFor="zaad" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
              Zaad
            </Label>
          </div>
          <div>
            <RadioGroupItem value="paypal" id="paypal" className="peer sr-only" />
            <Label htmlFor="paypal" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
              PayPal
            </Label>
          </div>
        </RadioGroup>
      );
    }
    return null;
  }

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
              {renderPaymentFields()}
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
            <DialogFooter className="flex-col sm:flex-col sm:space-x-0 gap-2">
               <Button className="w-full" onClick={handlePrintReceipt}>
                <Printer className="mr-2" />
                {t('printReceipt')}
              </Button>
               {lastCompletedOrder && <ClientReceiptPDF order={lastCompletedOrder} t={t} />}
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

function generateReceiptHtml(order: Order, t: Function) {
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
                    @import url('https://fonts.googleapis.com/css2?family=PT+Sans&display=swap');
                    body { 
                        font-family: 'PT Sans', sans-serif; 
                        margin: 0;
                        padding: 0;
                        background: #fff;
                    }
                    .receipt-container {
                        width: 300px;
                        margin: auto;
                        padding: 20px;
                        color: #000;
                    }
                    table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin-bottom: 1rem; 
                        font-size: 0.8rem;
                    }
                    th, td { 
                        padding: 4px; 
                        text-align: left; 
                    }
                    .header { text-align: center; margin-bottom: 1rem; }
                    .total { font-weight: bold; font-size: 1rem; margin-top: 1rem; text-align: right; }
                    @media print {
                        body { margin: 0; padding: 0; }
                        .receipt-container {
                            margin: 0;
                            padding: 10px;
                            width: 100%;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="receipt-container">
                    <div class="header">
                        <h2>${t('appName')}</h2>
                        <p>Order ID: ${order.orderId}</p>
                        <p>Date: ${new Date(order.date).toLocaleString()}</p>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Qty</th>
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
                </div>
            </body>
        </html>
    `;
}
