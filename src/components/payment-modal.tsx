"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/hooks/use-app";
import { Loader2, CheckCircle } from "lucide-react";

export function PaymentModal() {
  const { isPaymentModalOpen, setPaymentModalOpen, t, handleSuccessfulPayment } = useApp() as any; // Cast because handleSuccessfulPayment is added dynamically
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state on close
      setIsProcessing(false);
      setIsSuccess(false);
    }
    setPaymentModalOpen(open);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000); // Simulate network delay
  };

  const handleFinish = () => {
    handleSuccessfulPayment();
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
            <DialogFooter>
              <Button className="w-full" onClick={handleFinish}>
                {t('close')}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
