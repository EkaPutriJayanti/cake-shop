"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog"
import { Package, Plus, MapPin, Trash2 } from "lucide-react"

interface ReadyStockItem {
  id: number
  name: string
  price: number
  location: string
  available: number
  expiresIn: string
}

const initialStock: ReadyStockItem[] = [
  { id: 1, name: "Chocolate Fudge Cake", price: 200000, location: "Singaraja", available: 3, expiresIn: "Today" },
  { id: 2, name: "Strawberry Bento Cake", price: 85000, location: "Singaraja", available: 5, expiresIn: "Today" },
  { id: 3, name: "Red Velvet Cake", price: 250000, location: "Denpasar", available: 2, expiresIn: "Today" },
  { id: 4, name: "Vanilla Cupcake Set (6pcs)", price: 90000, location: "Denpasar", available: 8, expiresIn: "Today" },
  { id: 5, name: "Matcha Bento Cake", price: 95000, location: "Singaraja", available: 4, expiresIn: "Today" },
  { id: 6, name: "Tiramisu Cake", price: 280000, location: "Denpasar", available: 1, expiresIn: "Today" },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export default function AdminReadyStockPage() {
  const [stock, setStock] = useState(initialStock)
  const [showAdd, setShowAdd] = useState(false)
  const [locationFilter, setLocationFilter] = useState("all")

  const filtered = stock.filter(
    (item) => locationFilter === "all" || item.location === locationFilter
  )

  const totalItems = stock.reduce((s, i) => s + i.available, 0)
  const singarajaCount = stock.filter(i => i.location === "Singaraja").reduce((s, i) => s + i.available, 0)
  const denpasarCount = stock.filter(i => i.location === "Denpasar").reduce((s, i) => s + i.available, 0)

  const removeItem = (id: number) => {
    setStock(prev => prev.filter(i => i.id !== id))
  }

  const updateQuantity = (id: number, delta: number) => {
    setStock(prev => prev.map(i => i.id === id ? { ...i, available: Math.max(0, i.available + delta) } : i))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Ready Stock Management</h1>
          <p className="text-sm text-muted-foreground">Manage cakes available for same-day purchase</p>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="mr-2 size-4" /> Add Item
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Available</p>
              <p className="text-xl font-bold">{totalItems} items</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-chart-2">
              <MapPin className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Singaraja</p>
              <p className="text-xl font-bold">{singarajaCount} items</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-chart-5">
              <MapPin className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Denpasar</p>
              <p className="text-xl font-bold">{denpasarCount} items</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={locationFilter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setLocationFilter("all")}
        >
          All
        </Button>
        <Button
          variant={locationFilter === "Singaraja" ? "default" : "outline"}
          size="sm"
          onClick={() => setLocationFilter("Singaraja")}
        >
          Singaraja
        </Button>
        <Button
          variant={locationFilter === "Denpasar" ? "default" : "outline"}
          size="sm"
          onClick={() => setLocationFilter("Denpasar")}
        >
          Denpasar
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Cake</th>
                  <th className="p-4 font-medium text-muted-foreground">Price</th>
                  <th className="p-4 font-medium text-muted-foreground">Location</th>
                  <th className="p-4 font-medium text-muted-foreground">Available</th>
                  <th className="p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 last:border-0">
                    <td className="p-4 font-medium text-foreground">{item.name}</td>
                    <td className="p-4 font-medium text-accent">{formatPrice(item.price)}</td>
                    <td className="p-4">
                      <Badge variant="secondary">{item.location}</Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={item.available === 0}
                          aria-label="Decrease quantity"
                        >
                          -
                        </Button>
                        <span className="w-8 text-center font-bold">{item.available}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </Button>
                      </div>
                    </td>
                    <td className="p-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">No items found.</div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Ready Stock Item</DialogTitle>
            <DialogDescription>Add a new cake to the ready stock display</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              const newItem: ReadyStockItem = {
                id: Date.now(),
                name: formData.get("name") as string,
                price: parseInt(formData.get("price") as string),
                location: formData.get("location") as string,
                available: parseInt(formData.get("quantity") as string),
                expiresIn: "Today",
              }
              setStock(prev => [...prev, newItem])
              setShowAdd(false)
            }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Cake Name</Label>
              <Input id="name" name="name" placeholder="e.g., Chocolate Cake" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="price">Price (Rp)</Label>
                <Input id="price" name="price" type="number" placeholder="250000" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" name="quantity" type="number" placeholder="5" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Location</Label>
              <Select name="location" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Singaraja">Singaraja</SelectItem>
                  <SelectItem value="Denpasar">Denpasar</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit">Add to Ready Stock</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
