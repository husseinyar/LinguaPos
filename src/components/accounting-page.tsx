
"use client";

import { useState } from "react";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";

export function AccountingPage() {
  const { t, transactions, addTransaction } = useApp();
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleAddTransaction = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newTransaction: Omit<Transaction, 'id' | 'productName' | 'quantity'> = {
      date: new Date(),
      amount: parseFloat(formData.get("amount") as string),
      type: formData.get("type") as "income" | "expense",
      description: formData.get("description") as string,
    };
    addTransaction(newTransaction);
    setDialogOpen(false);
  };
  
  const formatCurrency = (amount: number) => {
    // This should ideally use the company's currency
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
  }

  const financialTransactions = transactions
    .filter(tx => tx.type === 'income' || tx.type === 'expense')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">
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
            {financialTransactions.length > 0 ? (
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('date')}</TableHead>
                            <TableHead>{t('description')}</TableHead>
                            <TableHead>{t('type')}</TableHead>
                            <TableHead className="text-right">{t('amount')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {financialTransactions.map((tx, index) => (
                            <TableRow key={index}>
                                <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
                                <TableCell>{tx.description}</TableCell>
                                <TableCell>
                                    <Badge variant={tx.type === 'income' ? 'secondary' : 'destructive'}>
                                        {t(tx.type)}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">{formatCurrency(tx.amount ?? 0)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                 </Table>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                {t("noTransactions")}
              </div>
            )}
          </CardContent>
        </Card>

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
