import { ShoppingCart, DollarSign, Clock, CheckCircle2, TrendingUp, Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Today's Orders", value: "12", change: "+3 from yesterday", icon: ShoppingCart, color: "text-accent" },
  { label: "Revenue Today", value: "Rp 3.2M", change: "+15% vs avg", icon: DollarSign, color: "text-chart-2" },
  { label: "In Production", value: "8", change: "3 urgent", icon: Clock, color: "text-chart-4" },
  { label: "Completed Today", value: "4", change: "On track", icon: CheckCircle2, color: "text-chart-2" },
]

const recentOrders = [
  { id: "BCH-001", customer: "Made Ayu", cake: "Custom Birthday Cake 20cm", status: "production", time: "10:30 AM" },
  { id: "BCH-002", customer: "Ketut Wira", cake: "Bento Cake - Love Letter", status: "payment_pending", time: "11:15 AM" },
  { id: "BCH-003", customer: "Putu Sari", cake: "Wedding Cake 3-Tier", status: "new", time: "12:00 PM" },
  { id: "BCH-004", customer: "Gede Arta", cake: "Chocolate Fudge Cake", status: "ready", time: "09:00 AM" },
  { id: "BCH-005", customer: "Ni Luh Dewi", cake: "Cupcake Set (12pcs)", status: "completed", time: "08:30 AM" },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  new: { label: "New", variant: "default" },
  payment_pending: { label: "Payment Pending", variant: "outline" },
  payment_verified: { label: "Verified", variant: "secondary" },
  production: { label: "In Production", variant: "default" },
  ready: { label: "Ready", variant: "secondary" },
  completed: { label: "Completed", variant: "outline" },
}

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of today&apos;s operations</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary ${stat.color}`}>
                <stat.icon className="size-5" />
              </div>
              <div className="flex flex-col">
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 font-medium text-muted-foreground">Order ID</th>
                  <th className="pb-3 font-medium text-muted-foreground">Customer</th>
                  <th className="pb-3 font-medium text-muted-foreground">Cake</th>
                  <th className="pb-3 font-medium text-muted-foreground">Status</th>
                  <th className="pb-3 font-medium text-muted-foreground">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => {
                  const sc = statusConfig[order.status]
                  return (
                    <tr key={order.id} className="border-b border-border/50 last:border-0">
                      <td className="py-3 font-mono text-xs font-medium text-foreground">{order.id}</td>
                      <td className="py-3 text-foreground">{order.customer}</td>
                      <td className="py-3 text-muted-foreground">{order.cake}</td>
                      <td className="py-3">
                        <Badge variant={sc.variant}>{sc.label}</Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">{order.time}</td>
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
