import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-1.5">
              <span className="text-xs font-medium text-secondary-foreground">Now serving Singaraja & Denpasar</span>
            </div>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Handcrafted Cakes for Every{" "}
              <span className="text-accent">Celebration</span>
            </h1>
            <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              From elegant wedding tiers to adorable bento cakes, we bring your sweetest dreams to life with artisanal craftsmanship and premium ingredients.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/order">
                <Button size="lg" className="gap-2">
                  Order Your Cake
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/catalog">
                <Button variant="outline" size="lg">
                  Browse Catalog
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">500+</span>
                <span className="text-xs text-muted-foreground">Cakes Delivered</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">4.9</span>
                <span className="text-xs text-muted-foreground">Customer Rating</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">2</span>
                <span className="text-xs text-muted-foreground">Locations in Bali</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero-cake.jpg"
                alt="Beautiful custom birthday cake with floral decorations"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-card p-4 shadow-lg ring-1 ring-border">
              <p className="text-xs text-muted-foreground">Next available slot</p>
              <p className="text-sm font-semibold text-foreground">Tomorrow, 10:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
