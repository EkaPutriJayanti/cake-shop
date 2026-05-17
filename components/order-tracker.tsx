"use client"

import { useState } from "react"
import { Search, CheckCircle2, Circle, Clock, Package, Truck, CreditCard } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockOrder = {
  id: "BCH-M5XKRT",
  customerName: "Made Ayu",
  cakeType: "Custom Birthday Cake",
  size: "20cm",
  date: "May 20, 2026",
  status: "production",
  steps: [
    { key: "new", label: "Order Placed", date: "May 15, 2026", done: true },
    { key: "payment_pending", label: "Payment Pending", date: "May 15, 2026", done: true },
    { key: "payment_verified", label: "Payment Verified", date: "May 16, 2026", done: true },
    { key: "production", label: "In Production", date: "May 17, 2026", done: true },
    { key: "ready", label: "Ready for Pickup", date: "", done: false },
    { key: "completed", label: "Completed", date: "", done: false },
  ],
}

export function OrderTracker() {
  const [trackingId, setTrackingId] = useState("")
  const [order, setOrder] = useState<typeof mockOrder | null>(null)
  const [searched, setSearched] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)
    if (trackingId.trim().length > 0) {
      setOrder(mockOrder)
    } else {
      setOrder(null)
    }
  }

  const statusIcons: Record<string, React.ReactNode> = {
    new: <Circle className="size-5" />,
    payment_pending: <CreditCard className="size-5" />,
    payment_verified: <CheckCircle2 className="size-5" />,
    production: <Clock className="size-5" />,
    ready: <Package className="size-5" />,
    completed: <Truck className="size-5" />,
  }

  return (
    <section className="py-8 lg:py-16">
      <div className="mx-auto max-w-2xl px-4 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Track Your Order</h1>
          <p className="mt-2 text-muted-foreground">Enter your order ID to see real-time status updates</p>
        </div>

        <form onSubmit={handleSearch} className="mb-8 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Enter order ID (e.g., BCH-M5XKRT)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button type="submit">Track</Button>
        </form>

        {order && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{order.cakeType}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Order {order.id} &middot; Size: {order.size} &middot; {order.date}
                  </p>
                </div>
                <Badge className="bg-accent text-accent-foreground">In Production</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative flex flex-col gap-0">
                {order.steps.map((step, index) => {
                  const isActive = step.key === order.status
                  const isDone = step.done
                  return (
                    <div key={step.key} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`flex size-10 items-center justify-center rounded-full ${isDone ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"} ${isActive ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""}`}>
                          {statusIcons[step.key]}
                        </div>
                        {index < order.steps.length - 1 && (
                          <div className={`my-1 h-8 w-0.5 ${isDone ? "bg-accent" : "bg-border"}`} />
                        )}
                      </div>
                      <div className="flex flex-col justify-center pb-8">
                        <p className={`text-sm font-medium ${isDone ? "text-foreground" : "text-muted-foreground"}`}>
                          {step.label}
                        </p>
                        {step.date && (
                          <p className="text-xs text-muted-foreground">{step.date}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {searched && !order && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No order found. Please check your order ID and try again.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
