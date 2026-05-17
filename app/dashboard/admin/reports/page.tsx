"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line,
} from "recharts"

const dailySales = [
  { time: "08:00", orders: 1, revenue: 250000 },
  { time: "09:00", orders: 2, revenue: 430000 },
  { time: "10:00", orders: 3, revenue: 680000 },
  { time: "11:00", orders: 1, revenue: 95000 },
  { time: "12:00", orders: 2, revenue: 450000 },
  { time: "13:00", orders: 1, revenue: 300000 },
  { time: "14:00", orders: 1, revenue: 180000 },
  { time: "15:00", orders: 1, revenue: 350000 },
]

const weeklySales = [
  { name: "Mon", orders: 8, revenue: 2800000 },
  { name: "Tue", orders: 10, revenue: 3200000 },
  { name: "Wed", orders: 7, revenue: 2500000 },
  { name: "Thu", orders: 12, revenue: 3800000 },
  { name: "Fri", orders: 14, revenue: 4200000 },
  { name: "Sat", orders: 18, revenue: 5500000 },
  { name: "Sun", orders: 15, revenue: 4800000 },
]

const categoryBreakdown = [
  { name: "Custom Cake", value: 40, color: "oklch(0.65 0.12 30)" },
  { name: "Bento Cake", value: 35, color: "oklch(0.60 0.10 160)" },
  { name: "Wedding Cake", value: 10, color: "oklch(0.75 0.12 75)" },
  { name: "Cupcakes", value: 15, color: "oklch(0.70 0.08 350)" },
]

const topProducts = [
  { name: "Bento Cake - Minimalist", orders: 28, revenue: 2380000 },
  { name: "Classic Birthday Cake 20cm", orders: 22, revenue: 5500000 },
  { name: "Chocolate Fudge Cake", orders: 18, revenue: 5400000 },
  { name: "Bento Cake - Love Letter", orders: 15, revenue: 1425000 },
  { name: "Party Cupcake Set", orders: 12, revenue: 2160000 },
]

const locationBreakdown = [
  { name: "Singaraja", value: 55, color: "oklch(0.65 0.12 30)" },
  { name: "Denpasar", value: 45, color: "oklch(0.60 0.10 160)" },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground">Detailed operational and sales reports</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Daily Orders</p>
            <p className="text-2xl font-bold text-foreground">12</p>
            <p className="text-xs text-chart-2">+3 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Daily Revenue</p>
            <p className="text-2xl font-bold text-foreground">Rp 3.2M</p>
            <p className="text-xs text-chart-2">+15% vs avg</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg Order Value</p>
            <p className="text-2xl font-bold text-foreground">Rp 267K</p>
            <p className="text-xs text-chart-2">+5% vs avg</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Completion Rate</p>
            <p className="text-2xl font-bold text-foreground">94%</p>
            <p className="text-xs text-muted-foreground">On target</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="daily">
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Orders by Hour (Today)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={dailySales}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                    <Bar dataKey="orders" className="fill-accent" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Revenue by Hour (Today)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={dailySales}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} formatter={(v: number) => formatPrice(v)} />
                    <Line type="monotone" dataKey="revenue" className="stroke-accent" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="weekly" className="mt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Weekly Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={weeklySales}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} formatter={(v: number) => formatPrice(v)} />
                    <Bar dataKey="revenue" className="fill-accent" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Weekly Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={weeklySales}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
                    <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                    <Line type="monotone" dataKey="orders" className="stroke-chart-2" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="breakdown" className="mt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sales by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value">
                        {categoryBreakdown.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-col gap-2">
                    {categoryBreakdown.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="size-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-muted-foreground">{item.name}: {item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sales by Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={locationBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value">
                        {locationBreakdown.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-col gap-2">
                    {locationBreakdown.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="size-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-muted-foreground">{item.name}: {item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Top Products This Week</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">#</th>
                  <th className="p-4 font-medium text-muted-foreground">Product</th>
                  <th className="p-4 font-medium text-muted-foreground">Orders</th>
                  <th className="p-4 font-medium text-muted-foreground">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={product.name} className="border-b border-border/50 last:border-0">
                    <td className="p-4">
                      <Badge variant={index < 3 ? "default" : "outline"}>{index + 1}</Badge>
                    </td>
                    <td className="p-4 font-medium text-foreground">{product.name}</td>
                    <td className="p-4 text-muted-foreground">{product.orders}</td>
                    <td className="p-4 font-medium text-accent">{formatPrice(product.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
