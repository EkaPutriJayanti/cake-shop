import Link from "next/link"
import { MapPin, Phone, Mail, Instagram } from "lucide-react"

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-foreground">Lucky Land</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Artisanal custom cakes crafted with love in Bali. From birthdays to weddings, we make every celebration sweeter.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/catalog" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Our Cakes</Link>
              <Link href="/order" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Order Now</Link>
              <Link href="/tracking" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Track Order</Link>
              <Link href="/ready-stock" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Ready Stock</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Locations</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <p className="text-sm text-muted-foreground">Singaraja, Buleleng, Bali</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <p className="text-sm text-muted-foreground">Denpasar, Bali</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-accent" />
                <span className="text-sm text-muted-foreground">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-accent" />
                <span className="text-sm text-muted-foreground">hello@luclyland.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="size-4 shrink-0 text-accent" />
                <span className="text-sm text-muted-foreground">@luclyland</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            {"© 2026 Bali Cake House. All rights reserved. Made with love in Bali."}
          </p>
        </div>
      </div>
    </footer>
  )
}
