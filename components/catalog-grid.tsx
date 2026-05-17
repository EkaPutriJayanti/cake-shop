"use client"

import Image from "next/image"
import { useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"

const products = [
  { id: 1, name: "Classic Birthday Cake", category: "custom", price: 250000, image: "/images/custom-cake.jpg", sizes: ["16cm", "20cm", "24cm"], popular: true },
  { id: 2, name: "Bento Cake - Minimalist", category: "bento", price: 85000, image: "/images/bento-cake.jpg", sizes: ["10cm"], popular: true },
  { id: 3, name: "Elegant Wedding Tier", category: "wedding", price: 1500000, image: "/images/wedding-cake.jpg", sizes: ["Custom"], popular: false },
  { id: 4, name: "Party Cupcake Set (12pcs)", category: "cupcakes", price: 180000, image: "/images/cupcakes.jpg", sizes: ["Standard"], popular: true },
  { id: 5, name: "Floral Birthday Cake", category: "custom", price: 350000, image: "/images/hero-cake.jpg", sizes: ["16cm", "20cm"], popular: false },
  { id: 6, name: "Bento Cake - Love Letter", category: "bento", price: 95000, image: "/images/bento-cake.jpg", sizes: ["10cm"], popular: true },
  { id: 7, name: "Three Tier Wedding Cake", category: "wedding", price: 2500000, image: "/images/wedding-cake.jpg", sizes: ["Custom"], popular: false },
  { id: 8, name: "Chocolate Overload Cake", category: "custom", price: 300000, image: "/images/custom-cake.jpg", sizes: ["16cm", "20cm", "24cm"], popular: true },
]

const categories = [
  { value: "all", label: "All Cakes" },
  { value: "custom", label: "Custom Cakes" },
  { value: "bento", label: "Bento Cakes" },
  { value: "wedding", label: "Wedding Cakes" },
  { value: "cupcakes", label: "Cupcakes" },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export function CatalogGrid() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("popular")

  const filtered = products
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === "all" || p.category === category
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sort === "popular") return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
      if (sort === "price-low") return a.price - b.price
      if (sort === "price-high") return b.price - a.price
      return 0
    })

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Our Cake Collection</h1>
          <p className="mt-2 text-muted-foreground">Browse our full range of handcrafted cakes</p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.value}
                variant={category === cat.value ? "default" : "outline"}
                size="sm"
                onClick={() => setCategory(cat.value)}
              >
                {cat.label}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search cakes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 sm:w-64"
              />
            </div>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="price-low">Price: Low</SelectItem>
                <SelectItem value="price-high">Price: High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <Link key={product.id} href={`/order?product=${product.id}`}>
              <Card className="group cursor-pointer overflow-hidden transition-all hover:shadow-md">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {product.popular && (
                    <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">Popular</Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground">{product.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{formatPrice(product.price)}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {product.sizes.map((size) => (
                      <span key={size} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                        {size}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">No cakes found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  )
}
