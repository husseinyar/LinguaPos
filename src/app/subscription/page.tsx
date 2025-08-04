
"use client";

import { AppProvider } from "@/components/app-provider";
import { SubscriptionPage } from "@/components/subscription-page";


export default function Subscription() {
  return (
    <AppProvider>
      <SubscriptionPage />
    </AppProvider>
  );
}
