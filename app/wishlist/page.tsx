"use client"

import { useQuery } from "@tanstack/react-query"
import { useWishlistStore } from "@/lib/store/wishlist-store"
import { getProductById } from "@/lib/api/products"
import { ProductCard } from "@/components/products/product-card"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"

export default function WishlistPage() {
  const { items } = useWishlistStore()

  const { data: products, isLoading } = useQuery({
    queryKey: ["wishlist-products", items],
    queryFn: async () => {
      const productPromises = items.map((id) => getProductById(id))
      const results = await Promise.all(productPromises)
      return results.filter((p) => p !== undefined)
    },
    enabled: items.length > 0,
  })

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center p-12">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">Save your favorite products for later</p>
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-muted-foreground">{items.length} items saved</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products?.map((product) => product && <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </div>
  )
}
