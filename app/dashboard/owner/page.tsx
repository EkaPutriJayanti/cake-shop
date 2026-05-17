"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, ShoppingCart, DollarSign, Users, Package } from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts"

const revenueData = [
  { name: "Mon", revenue: 2800000 },
  { name: "Tue", revenue: 3200000 },
  { name: "Wed", revenue: 2500000 },
  { name: "Thu", revenue: 3800000 },
  { name: "Fri", revenue: 4200000 },
  { name: "Sat", revenue: 5500000 },
  { name: "Sun", revenue: 4800000 },
]

const orderTrend = [
  { name: "Week 1", orders: 45 },
  { name: "Week 2", orders: 52 },
  { name: "Week 3", orders: 58 },
  { name: "Week 4", orders: 67 },
]

const cakeDistribution = [
  { name: "Custom Cake", value: 40, color: "oklch(0.65 0.12 30)" },
  { name: "Bento Cake", value: 35, color: "oklch(0.60 0.10 160)" },
  { name: "Wedding Cake", value: 10, color: "oklch(0.75 0.12 75)" },
  { name: "Cupcakes", value: 15, color: "oklch(0.70 0.08 350)" },
]

const stats = [
  { label: "Monthly Revenue", value: "Rp 52.8M", change: "+12%", icon: DollarSign },
  { label: "Total Orders", value: "222", change: "+8%", icon: ShoppingCart },
  { label: "Avg Order Value", value: "Rp 238K", change: "+5%", icon: TrendingUp },
  { label: "Active Staff", value: "6", change: "Full team", icon: Users },
]

export default function OwnerDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics Dashboard</h1>
        <p className="text-sm text-muted-foreground">Business performance overview</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
                <stat.icon className="size-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-chart-2">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip formatter={(v: number) => `Rp ${(v / 1000000).toFixed(1)}M`} contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                <Bar dataKey="revenue" className="fill-accent" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Order Trend (Monthly)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={orderTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
                <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
                <Line type="monotone" dataKey="orders" className="stroke-accent" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Cake Type Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={cakeDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {cakeDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid var(--border)", background: "var(--card)" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2">
              {cakeDistribution.map((item) => (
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
  )
}
