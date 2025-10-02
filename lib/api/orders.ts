import type { Order, Address } from "@/lib/types"

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface CreateOrderData {
  userId: string
  items: Array<{ productId: string; quantity: number; price: number }>
  total: number
  shippingAddress: Address
  paymentMethod: string
}

export async function createOrder(data: CreateOrderData): Promise<Order> {
  await delay(1000)

  // Mock order creation
  const order: Order = {
    id: Math.random().toString(36).substr(2, 9),
    userId: data.userId,
    items: [], // Would be populated with full product data
    total: data.total,
    status: "pending",
    shippingAddress: data.shippingAddress,
    paymentMethod: data.paymentMethod,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return order
}

export async function getOrders(userId: string): Promise<Order[]> {
  await delay(500)

  // Mock orders
  return []
}
