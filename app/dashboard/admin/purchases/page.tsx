"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ClipboardList, CheckCircle2, Clock, XCircle } from "lucide-react"

interface PurchaseRequest {
  id: string
  item: string
  quantity: string
  supplier: string
  reason: string
  status: "pending" | "approved" | "rejected" | "ordered"
  date: string
  requestedBy: string
}

const requests: PurchaseRequest[] = [
  { id: "PR-001", item: "Red Food Color", quantity: "100ml", supplier: "Color Pro", reason: "Stock below minimum", status: "pending", date: "May 17", requestedBy: "System (Auto)" },
  { id: "PR-002", item: "Fondant White", quantity: "5 kg", supplier: "Fondant Plus", reason: "Stock below minimum", status: "pending", date: "May 17", requestedBy: "System (Auto)" },
  { id: "PR-003", item: "Butter", quantity: "10 kg", supplier: "Dairy Fresh", reason: "Stock below minimum", status: "approved", date: "May 16", requestedBy: "System (Auto)" },
  { id: "PR-004", item: "Cream Cheese", quantity: "5 kg", supplier: "Dairy Fresh", reason: "Large wedding order incoming", status: "approved", date: "May 16", requestedBy: "Admin" },
  { id: "PR-005", item: "Gold Leaf Sheets", quantity: "20 sheets", supplier: "Deco Supply", reason: "Special order decoration", status: "ordered", date: "May 15", requestedBy: "Admin" },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive"; icon: React.ElementType }> = {
  pending: { label: "Pending", variant: "outline", icon: Clock },
  approved: { label: "Approved", variant: "default", icon: CheckCircle2 },
  rejected: { label: "Rejected", variant: "destructive", icon: XCircle },
  ordered: { label: "Ordered", variant: "secondary", icon: ClipboardList },
}

export default function PurchasesPage() {
  const [purchaseRequests, setPurchaseRequests] = useState(requests)

  const approveRequest = (id: string) => {
    setPurchaseRequests(prev => prev.map(r => r.id === id ? { ...r, status: "approved" as const } : r))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Purchase Requests</h1>
        <p className="text-sm text-muted-foreground">Manage inventory purchase requests and supplier orders</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {(["pending", "approved", "ordered", "rejected"] as const).map((status) => {
          const cfg = statusConfig[status]
          const count = purchaseRequests.filter(r => r.status === status).length
          return (
            <Card key={status}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                  <cfg.icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{cfg.label}</p>
                  <p className="text-xl font-bold">{count}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">ID</th>
                  <th className="p-4 font-medium text-muted-foreground">Item</th>
                  <th className="p-4 font-medium text-muted-foreground">Qty</th>
                  <th className="p-4 font-medium text-muted-foreground">Supplier</th>
                  <th className="p-4 font-medium text-muted-foreground">Reason</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {purchaseRequests.map((req) => {
                  const cfg = statusConfig[req.status]
                  return (
                    <tr key={req.id} className="border-b border-border/50 last:border-0">
                      <td className="p-4 font-mono text-xs">{req.id}</td>
                      <td className="p-4 font-medium">{req.item}</td>
                      <td className="p-4 text-muted-foreground">{req.quantity}</td>
                      <td className="p-4 text-muted-foreground">{req.supplier}</td>
                      <td className="p-4 text-muted-foreground">{req.reason}</td>
                      <td className="p-4"><Badge variant={cfg.variant}>{cfg.label}</Badge></td>
                      <td className="p-4">
                        {req.status === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => approveRequest(req.id)}>
                            Approve
                          </Button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
