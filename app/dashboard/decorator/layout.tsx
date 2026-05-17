"use client"

import { DashboardShell } from "@/components/dashboard-shell"

export default function DecoratorLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell role="decorator">{children}</DashboardShell>
}
