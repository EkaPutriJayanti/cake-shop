"use client"

import { useState } from "react"
import { Upload, CalendarDays, MapPin, Phone, User, MessageSquare, Cake } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const cakeTypes = [
  { value: "custom", label: "Custom Cake", priceRange: "Rp 250.000 - 1.000.000" },
  { value: "bento", label: "Bento Cake", priceRange: "Rp 85.000 - 150.000" },
  { value: "wedding", label: "Wedding Cake", priceRange: "Rp 1.500.000+" },
  { value: "cupcakes", label: "Cupcakes Set", priceRange: "Rp 150.000 - 400.000" },
]

const sizes = [
  { value: "10cm", label: "10cm (Bento)" },
  { value: "16cm", label: "16cm (4-6 servings)" },
  { value: "20cm", label: "20cm (8-10 servings)" },
  { value: "24cm", label: "24cm (12-15 servings)" },
  { value: "custom", label: "Custom Size" },
]

export function OrderForm() {
  const [delivery, setDelivery] = useState("pickup")
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-lg px-4 text-center lg:px-8">
          <div className="mb-6 flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
              <Cake className="size-8 text-accent" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground">Order Submitted!</h2>
          <p className="mt-4 text-muted-foreground">
            Thank you for your order! Our team will review it and send a confirmation via WhatsApp within 2 hours. Your order tracking ID is:
          </p>
          <p className="mt-4 rounded-lg bg-secondary p-4 font-mono text-lg font-bold text-foreground">
            BCH-{Date.now().toString(36).toUpperCase()}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Please save this ID to track your order status.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Place Your Order</h1>
          <p className="mt-2 text-muted-foreground">Fill in the details below and we&apos;ll get started on your dream cake.</p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}
          className="flex flex-col gap-6"
        >
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="size-5 text-accent" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Your full name" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">WhatsApp Number</Label>
                <Input id="phone" placeholder="+62 8xx-xxxx-xxxx" required />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input id="email" type="email" placeholder="your@email.com" />
              </div>
            </CardContent>
          </Card>

          {/* Cake Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Cake className="size-5 text-accent" />
                Cake Details
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label>Cake Type</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {cakeTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label} ({type.priceRange})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Size</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      {sizes.map((size) => (
                        <SelectItem key={size.value} value={size.value}>
                          {size.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="flavor">Flavor Preference</Label>
                <Input id="flavor" placeholder="e.g., Chocolate, Vanilla, Red Velvet, etc." />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message on Cake</Label>
                <Input id="message" placeholder="e.g., Happy Birthday Sarah!" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="notes">Design Notes & Special Requests</Label>
                <Textarea
                  id="notes"
                  placeholder="Describe your ideal cake design, color theme, decorations..."
                  rows={4}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Reference Image (optional)</Label>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-accent/50">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Upload className="size-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="size-5 text-accent" />
                Pickup or Delivery
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <RadioGroup value={delivery} onValueChange={setDelivery} className="grid gap-3 sm:grid-cols-2">
                <Label
                  htmlFor="pickup"
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-secondary [&:has(:checked)]:border-accent [&:has(:checked)]:bg-accent/5"
                >
                  <RadioGroupItem value="pickup" id="pickup" />
                  <div>
                    <p className="font-medium text-foreground">Shop Pickup</p>
                    <p className="text-xs text-muted-foreground">Collect from our store</p>
                  </div>
                </Label>
                <Label
                  htmlFor="delivery"
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-secondary [&:has(:checked)]:border-accent [&:has(:checked)]:bg-accent/5"
                >
                  <RadioGroupItem value="delivery" id="delivery" />
                  <div>
                    <p className="font-medium text-foreground">Delivery</p>
                    <p className="text-xs text-muted-foreground">We deliver to your door</p>
                  </div>
                </Label>
              </RadioGroup>

              {delivery === "pickup" && (
                <div className="flex flex-col gap-2">
                  <Label>Pickup Location</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="singaraja">Singaraja Store</SelectItem>
                      <SelectItem value="denpasar">Denpasar Store</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {delivery === "delivery" && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Textarea id="address" placeholder="Full delivery address in Bali..." rows={3} />
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input id="date" type="date" required />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00 AM</SelectItem>
                      <SelectItem value="10:00">10:00 AM</SelectItem>
                      <SelectItem value="11:00">11:00 AM</SelectItem>
                      <SelectItem value="12:00">12:00 PM</SelectItem>
                      <SelectItem value="13:00">01:00 PM</SelectItem>
                      <SelectItem value="14:00">02:00 PM</SelectItem>
                      <SelectItem value="15:00">03:00 PM</SelectItem>
                      <SelectItem value="16:00">04:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full">
            Submit Order
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            After submitting, our team will contact you via WhatsApp to confirm your order and payment details.
          </p>
        </form>
      </div>
    </section>
  )
}
