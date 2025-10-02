"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Package, ArrowRight } from "lucide-react"
import confetti from "canvas-confetti"

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const [orderId, setOrderId] = useState("")

  useEffect(() => {
    const id = searchParams.get("orderId")
    if (id) {
      setOrderId(id)
    }

    // Trigger confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    })
  }, [searchParams])

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-12 text-center space-y-6">
          <div className="flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Order Placed Successfully!</h1>
            <p className="text-muted-foreground">Thank you for your purchase</p>
          </div>

          {orderId && (
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="text-xl font-mono font-bold">#{orderId}</p>
            </div>
          )}

          <div className="space-y-3 text-left">
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Package className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <p className="font-semibold">Order Confirmation</p>
                <p className="text-sm text-muted-foreground">
                  We&apos;ve sent a confirmation email with your order details
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Package className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <p className="font-semibold">Estimated Delivery</p>
                <p className="text-sm text-muted-foreground">Your order will arrive in 3-5 business days</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button size="lg" className="flex-1" asChild>
              <Link href="/account/orders">
                View Order Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="flex-1 bg-transparent" asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-16 text-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  )
}
