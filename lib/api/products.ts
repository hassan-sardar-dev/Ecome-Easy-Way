import type { Product } from "@/lib/types"

// Mock product data
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones Pro",
    description:
      "Premium wireless headphones with active noise cancellation and 30-hour battery life. Experience crystal-clear audio quality.",
    price: 299.99,
    originalPrice: 399.99,
    images: ["/black-wireless-headphones.png", "/wireless-headphones-side.png", "/wireless-headphones-case.png"],
    category: "Electronics",
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    specifications: {
      Brand: "AudioTech",
      "Battery Life": "30 hours",
      Connectivity: "Bluetooth 5.0",
      Weight: "250g",
    },
    tags: ["wireless", "noise-cancelling", "premium"],
  },
  {
    id: "2",
    name: "Smart Watch Ultra",
    description:
      "Advanced fitness tracking, heart rate monitoring, and smartphone notifications. Water-resistant up to 50m.",
    price: 449.99,
    images: ["/smart-watch-black.jpg", "/smart-watch-display.jpg"],
    category: "Electronics",
    rating: 4.8,
    reviewCount: 256,
    inStock: true,
    specifications: {
      Brand: "TechWear",
      Display: "1.9 inch AMOLED",
      "Battery Life": "7 days",
      "Water Resistance": "50m",
    },
    tags: ["fitness", "smartwatch", "waterproof"],
  },
  {
    id: "3",
    name: "Minimalist Backpack",
    description:
      "Sleek and functional backpack with laptop compartment, water-resistant material, and ergonomic design.",
    price: 89.99,
    originalPrice: 129.99,
    images: ["/black-minimalist-backpack.jpg", "/backpack-interior.png"],
    category: "Fashion",
    rating: 4.3,
    reviewCount: 89,
    inStock: true,
    specifications: {
      Brand: "UrbanCarry",
      Material: "Water-resistant nylon",
      Capacity: "20L",
      "Laptop Size": "Up to 15 inch",
    },
    tags: ["backpack", "minimalist", "laptop"],
  },
  {
    id: "4",
    name: "Ergonomic Office Chair",
    description:
      "Premium office chair with lumbar support, adjustable armrests, and breathable mesh back. Perfect for long work sessions.",
    price: 349.99,
    images: ["/ergonomic-office-chair-black.jpg", "/office-chair-side-view.png"],
    category: "Home",
    rating: 4.7,
    reviewCount: 167,
    inStock: true,
    specifications: {
      Brand: "ComfortWork",
      Material: "Mesh and foam",
      "Weight Capacity": "150kg",
      Adjustable: "Height, armrests, lumbar",
    },
    tags: ["office", "ergonomic", "chair"],
  },
  {
    id: "5",
    name: "Mechanical Keyboard RGB",
    description:
      "High-performance mechanical keyboard with customizable RGB lighting and tactile switches. Built for gamers and professionals.",
    price: 159.99,
    images: ["/mechanical-keyboard-rgb.jpg", "/keyboard-close-up.jpg"],
    category: "Electronics",
    rating: 4.6,
    reviewCount: 203,
    inStock: true,
    specifications: {
      Brand: "KeyMaster",
      Switches: "Cherry MX Blue",
      Connectivity: "USB-C",
      Lighting: "RGB per-key",
    },
    tags: ["keyboard", "mechanical", "rgb", "gaming"],
  },
  {
    id: "6",
    name: "Portable Bluetooth Speaker",
    description:
      "Compact waterproof speaker with 360-degree sound and 12-hour battery life. Perfect for outdoor adventures.",
    price: 79.99,
    originalPrice: 99.99,
    images: ["/bluetooth-speaker-portable.jpg", "/speaker-outdoor.jpg"],
    category: "Electronics",
    rating: 4.4,
    reviewCount: 145,
    inStock: true,
    specifications: {
      Brand: "SoundWave",
      "Battery Life": "12 hours",
      "Water Resistance": "IPX7",
      Connectivity: "Bluetooth 5.0",
    },
    tags: ["speaker", "portable", "waterproof"],
  },
  {
    id: "7",
    name: "Designer Sunglasses",
    description: "Premium polarized sunglasses with UV400 protection and lightweight titanium frame.",
    price: 199.99,
    images: ["/designer-sunglasses.png", "/sunglasses-case.jpg"],
    category: "Fashion",
    rating: 4.5,
    reviewCount: 92,
    inStock: true,
    specifications: {
      Brand: "LuxVision",
      Material: "Titanium frame",
      "Lens Type": "Polarized",
      "UV Protection": "UV400",
    },
    tags: ["sunglasses", "designer", "polarized"],
  },
  {
    id: "8",
    name: "Smart LED Desk Lamp",
    description:
      "Adjustable LED lamp with wireless charging pad, multiple brightness levels, and color temperature control.",
    price: 69.99,
    images: ["/led-desk-lamp-modern.jpg", "/desk-lamp-wireless-charging.jpg"],
    category: "Home",
    rating: 4.6,
    reviewCount: 178,
    inStock: true,
    specifications: {
      Brand: "BrightDesk",
      "Power Output": "15W",
      Features: "Wireless charging, touch control",
      "Color Temperature": "3000K-6000K",
    },
    tags: ["lamp", "led", "wireless-charging"],
  },
]

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  search?: string
  sort?: "price-asc" | "price-desc" | "rating" | "newest"
}

export async function getProducts(filters?: ProductFilters) {
  await delay(500)

  let filtered = [...mockProducts]

  // Apply filters
  if (filters?.category) {
    filtered = filtered.filter((p) => p.category.toLowerCase() === filters.category?.toLowerCase())
  }

  if (filters?.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!)
  }

  if (filters?.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!)
  }

  if (filters?.rating !== undefined) {
    filtered = filtered.filter((p) => p.rating >= filters.rating!)
  }

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.tags?.some((tag) => tag.toLowerCase().includes(search)),
    )
  }

  // Apply sorting
  if (filters?.sort) {
    switch (filters.sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        // Mock: reverse order for "newest"
        filtered.reverse()
        break
    }
  }

  return filtered
}

export async function getProductById(id: string) {
  await delay(300)
  return mockProducts.find((p) => p.id === id)
}

export async function getRelatedProducts(productId: string, category: string) {
  await delay(300)
  return mockProducts.filter((p) => p.id !== productId && p.category === category).slice(0, 4)
}

export const categories = ["Electronics", "Fashion", "Home"]
