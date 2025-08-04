
"use client";

import { AppProvider } from "@/components/app-provider";
import { AccountingPage } from "@/components/accounting-page";


export default function Accounting() {
  return (
    <AppProvider>
      <AccountingPage />
    </AppProvider>
  );
}
