import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Custom Cakes",
    description: "Personalized designs for birthdays, anniversaries, and special events",
    image: "/images/custom-cake.jpg",
    href: "/catalog?category=custom",
    count: "50+ designs",
  },
  {
    name: "Bento Cakes",
    description: "Cute Korean-style mini cakes perfect for intimate celebrations",
    image: "/images/bento-cake.jpg",
    href: "/catalog?category=bento",
    count: "30+ designs",
  },
  {
    name: "Wedding Cakes",
    description: "Elegant multi-tiered masterpieces for your special day",
    image: "/images/wedding-cake.jpg",
    href: "/catalog?category=wedding",
    count: "20+ designs",
  },
  {
    name: "Cupcakes & Treats",
    description: "Delightful assortments for parties and corporate events",
    image: "/images/cupcakes.jpg",
    href: "/catalog?category=cupcakes",
    count: "40+ options",
  },
]

export function CategoriesSection() {
  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">Our Collection</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cakes for Every Occasion
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Explore our range of handcrafted cakes, each made with the finest ingredients and decorated with artisan expertise.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Card className="group cursor-pointer overflow-hidden border-border/50 transition-all hover:border-accent/30 hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-foreground/5 transition-colors group-hover:bg-foreground/0" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{category.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{category.count}</p>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
