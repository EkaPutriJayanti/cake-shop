import { PublicNavbar } from "@/components/public-navbar"
import { PublicFooter } from "@/components/public-footer"
import { CatalogGrid } from "@/components/catalog-grid"

export default function CatalogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <CatalogGrid />
      </main>
      <PublicFooter />
    </div>
  )
}
