import { PublicNavbar } from "@/components/public-navbar"
import { PublicFooter } from "@/components/public-footer"
import { OrderForm } from "@/components/order-form"

export default function OrderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <OrderForm />
      </main>
      <PublicFooter />
    </div>
  )
}
