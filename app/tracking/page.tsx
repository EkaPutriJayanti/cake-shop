import { PublicNavbar } from "@/components/public-navbar"
import { PublicFooter } from "@/components/public-footer"
import { OrderTracker } from "@/components/order-tracker"

export default function TrackingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <OrderTracker />
      </main>
      <PublicFooter />
    </div>
  )
}
