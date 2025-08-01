"use client";

import { AppProvider } from "@/components/app-provider";
import { DocumentsPage } from "@/components/documents-page";

export default function Documents() {
  return (
    <AppProvider>
      <DocumentsPage />
    </AppProvider>
  );
}
