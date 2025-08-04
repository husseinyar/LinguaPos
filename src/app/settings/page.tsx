
"use client";

import { AppProvider } from "@/components/app-provider";
import { SettingsPage } from "@/components/settings-page";

export default function Settings() {
  return (
    <AppProvider>
      <SettingsPage />
    </AppProvider>
  );
}
