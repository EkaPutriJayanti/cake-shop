"use client"

import { useState } from "react"
import { Search, Filter, MoreHorizontal, Eye, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type OrderStatus = "new" | "payment_pending" | "payment_verified" | "production" | "ready" | "completed"

interface Order {
  id: string
  customer: string
  phone: string
  cake: string
  size: string
  date: string
  status: OrderStatus
  total: number
  delivery: string
  notes: string
}

const ordersData: Order[] = [
  { id: "BCH-001", customer: "Made Ayu", phone: "+62 812-3456-001", cake: "Custom Birthday Cake", size: "20cm", date: "May 20, 2026", status: "production", total: 350000, delivery: "Pickup - Singaraja", notes: "Pink theme with flowers" },
  { id: "BCH-002", customer: "Ketut Wira", phone: "+62 812-3456-002", cake: "Bento Cake - Love Letter", size: "10cm", date: "May 19, 2026", status: "payment_pending", total: 95000, delivery: "Pickup - Denpasar", notes: "Write: I Love You" },
  { id: "BCH-003", customer: "Putu Sari", phone: "+62 812-3456-003", cake: "Wedding Cake 3-Tier", size: "Custom", date: "June 15, 2026", status: "new", total: 2500000, delivery: "Delivery - Denpasar", notes: "White and gold theme, tropical flowers" },
  { id: "BCH-004", customer: "Gede Arta", phone: "+62 812-3456-004", cake: "Chocolate Fudge Cake", size: "20cm", date: "May 18, 2026", status: "ready", total: 300000, delivery: "Pickup - Singaraja", notes: "Extra chocolate ganache" },
  { id: "BCH-005", customer: "Ni Luh Dewi", phone: "+62 812-3456-005", cake: "Cupcake Set (12pcs)", size: "Standard", date: "May 17, 2026", status: "completed", total: 180000, delivery: "Delivery - Singaraja", notes: "Assorted flavors" },
  { id: "BCH-006", customer: "Wayan Suci", phone: "+62 812-3456-006", cake: "Bento Cake - Minimalist", size: "10cm", date: "May 19, 2026", status: "payment_verified", total: 85000, delivery: "Pickup - Denpasar", notes: "Simple cream with heart" },
  { id: "BCH-007", customer: "Kadek Rai", phone: "+62 812-3456-007", cake: "Floral Birthday Cake", size: "24cm", date: "May 21, 2026", status: "new", total: 450000, delivery: "Delivery - Denpasar", notes: "Pastel colors, buttercream flowers" },
  { id: "BCH-008", customer: "Nyoman Ari", phone: "+62 812-3456-008", cake: "Red Velvet Cake", size: "16cm", date: "May 20, 2026", status: "production", total: 250000, delivery: "Pickup - Singaraja", notes: "Cream cheese frosting" },
]

const statusConfig: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "outline" | "destructive"; next?: OrderStatus; nextLabel?: string }> = {
  new: { label: "New", variant: "default", next: "payment_pending", nextLabel: "Send Invoice" },
  payment_pending: { label: "Payment Pending", variant: "outline", next: "payment_verified", nextLabel: "Verify Payment" },
  payment_verified: { label: "Verified", variant: "secondary", next: "production", nextLabel: "Start Production" },
  production: { label: "In Production", variant: "default", next: "ready", nextLabel: "Mark Ready" },
  ready: { label: "Ready", variant: "secondary", next: "completed", nextLabel: "Complete" },
  completed: { label: "Completed", variant: "outline" },
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export default function OrdersPage() {
  const [orders, setOrders] = useState(ordersData)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const filtered = orders.filter((o) => {
    const matchesSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    if (selectedOrder?.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null)
    }
  }

  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Order Management</h1>
        <p className="text-sm text-muted-foreground">Manage and track all incoming orders</p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {(Object.keys(statusConfig) as OrderStatus[]).map((status) => {
          const cfg = statusConfig[status]
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}
              className={`flex flex-col items-center rounded-lg border p-3 transition-colors ${statusFilter === status ? "border-accent bg-accent/5" : "border-border hover:bg-secondary"}`}
            >
              <span className="text-lg font-bold text-foreground">{statusCounts[status] || 0}</span>
              <span className="text-[10px] text-muted-foreground">{cfg.label}</span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by customer or order ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {(Object.keys(statusConfig) as OrderStatus[]).map((s) => (
              <SelectItem key={s} value={s}>{statusConfig[s].label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Order</th>
                  <th className="p-4 font-medium text-muted-foreground">Customer</th>
                  <th className="p-4 font-medium text-muted-foreground">Cake</th>
                  <th className="p-4 font-medium text-muted-foreground">Date</th>
                  <th className="p-4 font-medium text-muted-foreground">Total</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const sc = statusConfig[order.status]
                  return (
                    <tr key={order.id} className="border-b border-border/50 last:border-0 hover:bg-secondary/50">
                      <td className="p-4 font-mono text-xs font-medium">{order.id}</td>
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-foreground">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.phone}</p>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{order.cake} ({order.size})</td>
                      <td className="p-4 text-muted-foreground">{order.date}</td>
                      <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                      <td className="p-4"><Badge variant={sc.variant}>{sc.label}</Badge></td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)} aria-label="View order details">
                            <Eye className="size-4" />
                          </Button>
                          {sc.next && (
                            <Button variant="ghost" size="sm" className="text-xs" onClick={() => updateStatus(order.id, sc.next!)}>
                              {sc.nextLabel} <ChevronRight className="ml-1 size-3" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">No orders found.</div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order {selectedOrder?.id}</DialogTitle>
            <DialogDescription>Order details and management</DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Customer</p>
                  <p className="font-medium">{selectedOrder.customer}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedOrder.phone}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cake</p>
                  <p className="font-medium">{selectedOrder.cake}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Size</p>
                  <p className="font-medium">{selectedOrder.size}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Delivery</p>
                  <p className="font-medium">{selectedOrder.delivery}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedOrder.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total</p>
                  <p className="font-medium text-accent">{formatPrice(selectedOrder.total)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <Badge variant={statusConfig[selectedOrder.status].variant}>
                    {statusConfig[selectedOrder.status].label}
                  </Badge>
                </div>
              </div>
              <div className="text-sm">
                <p className="text-muted-foreground">Notes</p>
                <p className="mt-1 rounded-lg bg-secondary p-3">{selectedOrder.notes}</p>
              </div>
              {statusConfig[selectedOrder.status].next && (
                <Button
                  className="w-full"
                  onClick={() => updateStatus(selectedOrder.id, statusConfig[selectedOrder.status].next!)}
                >
                  {statusConfig[selectedOrder.status].nextLabel}
                  <ChevronRight className="ml-2 size-4" />
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
