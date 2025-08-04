
"use client";

import * as React from "react"
import { usePathname } from "next/navigation";
import Link from "next/link"
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Box,
  ShoppingCart,
  Receipt,
  Users,
  LogOut,
  Moon,
  Sun,
  Settings,
  CreditCard,
  Book,
  FileText,
} from "lucide-react"
import { useApp } from "@/hooks/use-app"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";

function ThemeToggle() {
    const { setTheme, theme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}

function MainSidebar() {
  const pathname = usePathname();
  const { currentCompany, logout } = useApp();

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/pos", label: "POS", icon: ShoppingCart },
    { href: "/inventory", label: "Inventory", icon: Box },
    { href: "/orders", label: "Orders", icon: Receipt },
    { href: "/customers", label: "Customers", icon: Users },
  ];
  
  const moduleItems = [
      { href: "/accounting", label: "Accounting", icon: Book },
      { href: "/hr", label: "HR", icon: Users },
      { href: "/documents", label: "Documents", icon: FileText },
  ]

  const bottomMenuItems = [
    { href: "/subscription", label: "Subscription", icon: CreditCard },
    { href: "/settings", label: "Settings", icon: Settings },
  ]

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader>
           {currentCompany && (
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={currentCompany.logo} alt={currentCompany.name} />
                    <AvatarFallback>{currentCompany.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-lg font-semibold">{currentCompany.name}</span>
            </div>
           )}
        </SidebarHeader>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
         <SidebarMenu>
          <p className="px-2 text-xs font-semibold text-muted-foreground mb-1">Modules</p>
          {moduleItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
             {bottomMenuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                >
                    <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
        <div className="flex items-center justify-between">
            <ThemeToggle />
            <SidebarMenuButton onClick={logout} >
                <LogOut className="h-4 w-4" />
                Logout
            </SidebarMenuButton>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function InnerLayout({ children }: { children: React.ReactNode }) {
    useSidebar();
    return (
        <>
            <MainSidebar />
            <SidebarInset>
                <header className="flex items-center justify-between p-4 border-b md:hidden">
                    <p className="font-semibold">LinguaPOS</p>
                    <SidebarTrigger />
                </header>
                <main className="flex-1 p-4 md:p-6">
                    {children}
                </main>
            </SidebarInset>
        </>
    )
}

export function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
       <InnerLayout>{children}</InnerLayout>
    </SidebarProvider>
  )
}
