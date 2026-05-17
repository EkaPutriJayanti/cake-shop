import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/about-bakery.jpg"
              alt="Lucky Land bakery interior with beautiful cake displays"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">Our Story</p>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A Passion for Baking, Born in Bali
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              What started as a small home bakery in Singaraja has grown into one of Bali&apos;s most trusted cake businesses. With two locations now serving Singaraja and Denpasar, we continue to pour our heart into every cake we create.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Our team of skilled bakers and decorators combine traditional techniques with modern artistry to create cakes that taste as incredible as they look. We use only premium, locally-sourced ingredients.
            </p>
            <Link href="/catalog">
              <Button variant="outline" className="w-fit gap-2">
                Explore Our Cakes
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
