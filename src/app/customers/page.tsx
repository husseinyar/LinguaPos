"use client";

import { MainLayout } from "@/components/main-layout";

export default function CustomersPage() {
  return (
    <MainLayout>
        <div className="flex justify-between items-center mb-6">
             <h1 className="text-3xl font-bold">Customers</h1>
        </div>
        <p>Customers list will go here...</p>
    </MainLayout>
  )
}
