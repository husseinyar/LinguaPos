
"use client";

import { AppProvider } from "@/components/app-provider";
import { HRPage } from "@/components/hr-page";

export default function HR() {
  return (
    <AppProvider>
      <HRPage />
    </AppProvider>
  );
}
