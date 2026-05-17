"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, AlertTriangle, Search, Plus } from "lucide-react"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface InventoryItem {
  id: number
  name: string
  category: string
  stock: number
  unit: string
  minStock: number
  supplier: string
  lastUpdated: string
}

const initialInventory: InventoryItem[] = [
  { id: 1, name: "Wheat Flour", category: "Dry Goods", stock: 15, unit: "kg", minStock: 10, supplier: "Bali Flour Co.", lastUpdated: "May 17" },
  { id: 2, name: "Eggs", category: "Fresh", stock: 200, unit: "pcs", minStock: 100, supplier: "Kintamani Egg Farm", lastUpdated: "May 17" },
  { id: 3, name: "Granulated Sugar", category: "Dry Goods", stock: 8, unit: "kg", minStock: 5, supplier: "Sweet Bali", lastUpdated: "May 16" },
  { id: 4, name: "Butter", category: "Dairy", stock: 5, unit: "kg", minStock: 6, supplier: "Dairy Fresh", lastUpdated: "May 16" },
  { id: 5, name: "Cream Cheese", category: "Dairy", stock: 2.5, unit: "kg", minStock: 3, supplier: "Dairy Fresh", lastUpdated: "May 15" },
  { id: 6, name: "Cocoa Powder", category: "Dry Goods", stock: 3, unit: "kg", minStock: 2, supplier: "Bali Cocoa", lastUpdated: "May 16" },
  { id: 7, name: "Vanilla Extract", category: "Flavoring", stock: 500, unit: "ml", minStock: 200, supplier: "Spice Island", lastUpdated: "May 14" },
  { id: 8, name: "Red Food Color", category: "Coloring", stock: 30, unit: "ml", minStock: 50, supplier: "Color Pro", lastUpdated: "May 12" },
  { id: 9, name: "Cake Boxes (20cm)", category: "Packaging", stock: 45, unit: "pcs", minStock: 30, supplier: "Box Bali", lastUpdated: "May 15" },
  { id: 10, name: "Fondant White", category: "Decoration", stock: 1, unit: "kg", minStock: 3, supplier: "Fondant Plus", lastUpdated: "May 10" },
  { id: 11, name: "Whipping Cream", category: "Dairy", stock: 8, unit: "ltr", minStock: 5, supplier: "Dairy Fresh", lastUpdated: "May 17" },
  { id: 12, name: "Bento Box (10cm)", category: "Packaging", stock: 60, unit: "pcs", minStock: 40, supplier: "Box Bali", lastUpdated: "May 15" },
]

export default function InventoryPage() {
  const [inventory, setInventory] = useState(initialInventory)
  const [search, setSearch] = useState("")
  const [showLowOnly, setShowLowOnly] = useState(false)

  const filtered = inventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchesLow = !showLowOnly || item.stock <= item.minStock
    return matchesSearch && matchesLow
  })

  const lowStockCount = inventory.filter(i => i.stock <= i.minStock).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Inventory Management</h1>
          <p className="text-sm text-muted-foreground">Track stock levels and manage supplies</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Items</p>
              <p className="text-xl font-bold">{inventory.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className={lowStockCount > 0 ? "border-destructive/30" : ""}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-destructive">
              <AlertTriangle className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Low Stock Alerts</p>
              <p className="text-xl font-bold">{lowStockCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-chart-2">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Sufficient Stock</p>
              <p className="text-xl font-bold">{inventory.length - lowStockCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button
          variant={showLowOnly ? "default" : "outline"}
          size="sm"
          onClick={() => setShowLowOnly(!showLowOnly)}
        >
          <AlertTriangle className="mr-2 size-4" />
          Low Stock Only
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Item</th>
                  <th className="p-4 font-medium text-muted-foreground">Category</th>
                  <th className="p-4 font-medium text-muted-foreground">Stock</th>
                  <th className="p-4 font-medium text-muted-foreground">Min Stock</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 font-medium text-muted-foreground">Supplier</th>
                  <th className="p-4 font-medium text-muted-foreground">Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const isLow = item.stock <= item.minStock
                  return (
                    <tr key={item.id} className={`border-b border-border/50 last:border-0 ${isLow ? "bg-destructive/5" : ""}`}>
                      <td className="p-4 font-medium text-foreground">{item.name}</td>
                      <td className="p-4 text-muted-foreground">{item.category}</td>
                      <td className="p-4 font-medium">{item.stock} {item.unit}</td>
                      <td className="p-4 text-muted-foreground">{item.minStock} {item.unit}</td>
                      <td className="p-4">
                        {isLow ? (
                          <Badge variant="destructive">Low Stock</Badge>
                        ) : (
                          <Badge variant="secondary">Sufficient</Badge>
                        )}
                      </td>
                      <td className="p-4 text-muted-foreground">{item.supplier}</td>
                      <td className="p-4 text-muted-foreground">{item.lastUpdated}</td>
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
