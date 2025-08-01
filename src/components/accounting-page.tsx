"use client";

import { Header } from "@/components/header";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";

export function AccountingPage() {
  const { t } = useApp();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold font-headline">{t('accounting')}</h1>
            <Button>
                <PlusCircle className="mr-2" />
                {t('addTransaction')}
            </Button>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>{t('allTransactions')}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center text-muted-foreground py-12">
                    {t('noTransactions')}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
