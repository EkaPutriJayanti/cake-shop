import { PublicNavbar } from "@/components/public-navbar"
import { PublicFooter } from "@/components/public-footer"
import { ReadyStockDisplay } from "@/components/ready-stock-display"

export default function ReadyStockPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <ReadyStockDisplay />
      </main>
      <PublicFooter />
    </div>
  )
}
