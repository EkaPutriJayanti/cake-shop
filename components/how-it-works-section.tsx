import { ClipboardList, Palette, Truck, MessageCircle } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "Tell Us Your Vision",
    description: "Share your cake ideas through our online form or WhatsApp. Upload reference images and details.",
  },
  {
    icon: ClipboardList,
    title: "We Confirm & Plan",
    description: "Our team reviews your order, confirms the design, and schedules production.",
  },
  {
    icon: Palette,
    title: "Handcrafted with Care",
    description: "Our skilled bakers and decorators bring your dream cake to life with premium ingredients.",
  },
  {
    icon: Truck,
    title: "Pickup or Delivery",
    description: "Collect your cake from our shop or have it delivered fresh to your doorstep in Bali.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">How It Works</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Order in 4 Simple Steps
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative flex flex-col items-center text-center">
              <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-secondary">
                <step.icon className="size-6 text-accent" />
              </div>
              <span className="mb-2 text-xs font-bold text-accent">Step {index + 1}</span>
              <h3 className="mb-2 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-7 hidden h-px w-8 bg-border lg:block" style={{ transform: "translateX(100%)" }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
