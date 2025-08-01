"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import type { Transaction } from "@/lib/types";

export function AccountingPage() {
  const { t } = useApp();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const handleAddTransaction = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      date: new Date(),
      amount: parseFloat(formData.get("amount") as string),
      type: formData.get("type") as "income" | "expense",
      description: formData.get("description") as string,
    };
    setTransactions((prev) => [...prev, newTransaction]);
    setDialogOpen(false);
  };

  const sortedTransactions = transactions
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 10);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-headline">
            {t("accounting")}
          </h1>
          <Button onClick={() => setDialogOpen(true)}>
            <PlusCircle className="mr-2" />
            {t("addTransaction")}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{t("allTransactions")}</CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length > 0 ? (
                 <div className="text-left text-sm">
                    {sortedTransactions.map(tx => (
                        <div key={tx.id} className="mb-2 p-2 border rounded-md grid grid-cols-2 md:grid-cols-4 gap-2 items-center">
                            <p><strong>{t('date')}:</strong> {tx.date.toLocaleDateString()}</p>
                            <p><strong>{t('description')}:</strong> {tx.description}</p>
                            <p><strong>{t('type')}:</strong> <span className={tx.type === 'income' ? 'text-green-600' : 'text-red-600'}>{t(tx.type)}</span></p>
                            <p><strong>{t('amount')}:</strong> ${tx.amount.toFixed(2)}</p>
                        </div>
                    ))}
                </div>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                {t("noTransactions")}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("addTransaction")}</DialogTitle>
            <DialogDescription>
              {t("paymentModalDescription")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddTransaction}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amount" className="text-right">
                  {t("amount")}
                </Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  step="0.01"
                  required
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  {t("type")}
                </Label>
                <Select name="type" required defaultValue="income">
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">{t("income")}</SelectItem>
                    <SelectItem value="expense">{t("expense")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  {t("description")}
                </Label>
                <Input
                  id="description"
                  name="description"
                  required
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">
                  {t("close")}
                </Button>
              </DialogClose>
              <Button type="submit">{t("addTransaction")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
