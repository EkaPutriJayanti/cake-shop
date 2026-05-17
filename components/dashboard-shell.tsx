"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingCart, Package, ClipboardList, DollarSign,
  BarChart3, Calendar, Users, TrendingUp, Wallet, FileText,
  Cake, Palette, Clock, LogOut, ShoppingBag, Bell, ChevronDown,
  Settings,
} from "lucide-react"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarInset, SidebarTrigger,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavItem = { href: string; label: string; icon: React.ElementType; badge?: number }

const roleNavs: Record<string, { label: string; color: string; items: NavItem[] }> = {
  admin: {
    label: "Admin",
    color: "bg-accent",
    items: [
      { href: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/dashboard/admin/orders", label: "Orders", icon: ShoppingCart, badge: 5 },
      { href: "/dashboard/admin/ready-stock", label: "Ready Stock", icon: Package },
      { href: "/dashboard/admin/inventory", label: "Inventory", icon: ClipboardList },
      { href: "/dashboard/admin/purchases", label: "Purchase Requests", icon: DollarSign },
      { href: "/dashboard/admin/transactions", label: "Transactions", icon: Wallet },
      { href: "/dashboard/admin/reports", label: "Reports", icon: BarChart3 },
      { href: "/dashboard/admin/leave", label: "Leave Requests", icon: Calendar },
    ],
  },
  baker: {
    label: "Baker",
    color: "bg-chart-2",
    items: [
      { href: "/dashboard/baker", label: "Production Schedule", icon: Cake },
      { href: "/dashboard/baker/ingredients", label: "Ingredient Needs", icon: Package },
      { href: "/dashboard/baker/leave", label: "Leave Request", icon: Calendar },
      { href: "/dashboard/baker/leave-history", label: "Leave History", icon: Clock },
    ],
  },
  decorator: {
    label: "Decorator",
    color: "bg-chart-5",
    items: [
      { href: "/dashboard/decorator", label: "Decoration Schedule", icon: Palette },
      { href: "/dashboard/decorator/leave", label: "Leave Request", icon: Calendar },
      { href: "/dashboard/decorator/leave-history", label: "Leave History", icon: Clock },
    ],
  },
  owner: {
    label: "Owner",
    color: "bg-primary",
    items: [
      { href: "/dashboard/owner", label: "Analytics", icon: BarChart3 },
      { href: "/dashboard/owner/payroll", label: "Payroll", icon: Wallet },
      { href: "/dashboard/owner/prediction", label: "Predictions", icon: TrendingUp },
      { href: "/dashboard/owner/leave", label: "Leave Approval", icon: Calendar },
      { href: "/dashboard/owner/kpi", label: "KPI Reports", icon: FileText },
      { href: "/dashboard/owner/users", label: "User Management", icon: Users },
    ],
  },
}

export function DashboardShell({
  role,
  children,
}: {
  role: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const nav = roleNavs[role] || roleNavs.admin

  return (
    <SidebarProvider>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-sidebar-primary">
              <ShoppingBag className="size-4 text-sidebar-primary-foreground" />
            </div>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="text-sm font-semibold text-sidebar-foreground">Lucky Land</span>
              <span className="text-xs text-sidebar-foreground/60">{nav.label} Panel</span>
            </div>
          </Link>
        </SidebarHeader>
        <Separator className="bg-sidebar-border" />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={isActive} tooltip={item.label}>
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.label}</span>
                          {item.badge && (
                            <Badge className="ml-auto bg-sidebar-primary text-sidebar-primary-foreground text-[10px] h-5 min-w-5 px-1">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton size="lg">
                    <Avatar className="size-6">
                      <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-xs">
                        {nav.label.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-medium">{nav.label} User</span>
                      <span className="text-[10px] text-sidebar-foreground/60">{role}@luckyland.com</span>
                    </div>
                    <ChevronDown className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/login"><LogOut className="mr-2 size-4" /> Sign Out</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-6">
          <SidebarTrigger />
          <div className="flex-1" />
          <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
            <Bell className="size-4" />
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-accent" />
          </Button>
        </header>
        <div className="flex-1 p-4 lg:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
