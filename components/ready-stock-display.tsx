import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const readyStock = [
  { id: 1, name: "Chocolate Fudge Cake", price: 200000, image: "/images/custom-cake.jpg", location: "Singaraja", available: 3, expiresIn: "Today" },
  { id: 2, name: "Strawberry Bento Cake", price: 85000, image: "/images/bento-cake.jpg", location: "Singaraja", available: 5, expiresIn: "Today" },
  { id: 3, name: "Red Velvet Cake", price: 250000, image: "/images/hero-cake.jpg", location: "Denpasar", available: 2, expiresIn: "Today" },
  { id: 4, name: "Vanilla Cupcake Set (6pcs)", price: 90000, image: "/images/cupcakes.jpg", location: "Denpasar", available: 8, expiresIn: "Today" },
  { id: 5, name: "Matcha Bento Cake", price: 95000, image: "/images/bento-cake.jpg", location: "Singaraja", available: 4, expiresIn: "Today" },
  { id: 6, name: "Tiramisu Cake", price: 280000, image: "/images/custom-cake.jpg", location: "Denpasar", available: 1, expiresIn: "Today" },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export function ReadyStockDisplay() {
  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Ready Stock</h1>
          <p className="mt-2 text-muted-foreground">Fresh cakes available now - no waiting required! Walk in or order for same-day pickup.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {readyStock.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
                  {item.available} available
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <p className="mt-1 text-lg font-bold text-accent">{formatPrice(item.price)}</p>
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" />
                    {item.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    Available {item.expiresIn}
                  </span>
                </div>
                <Link href={`/order?product=${item.id}&ready=true`}>
                  <Button className="mt-4 w-full" size="sm">Order Now</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
