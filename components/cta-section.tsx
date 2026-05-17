import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center sm:px-12 lg:px-16">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Order Your Dream Cake?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80">
            Place your custom order today and let us create something extraordinary for your next celebration. Minimum 3 days advance ordering recommended.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/order">
              <Button size="lg" variant="secondary" className="gap-2">
                Start Your Order
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/tracking">
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                Track Existing Order
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
