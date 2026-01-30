import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { hashPassword } from "@/lib/auth"

const sampleProducts = [
  {
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with active noise cancellation and 30-hour battery life.",
    price: 299.99,
    originalPrice: 399.99,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
    category: "Electronics",
    stock: 50,
    rating: 4.8,
    reviewCount: 256,
    featured: true,
  },
  {
    name: "Smart Watch Pro",
    description: "Advanced smartwatch with health monitoring, GPS, and water resistance.",
    price: 449.99,
    originalPrice: 549.99,
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
    category: "Electronics",
    stock: 35,
    rating: 4.6,
    reviewCount: 189,
    featured: true,
  },
  {
    name: "Leather Weekend Bag",
    description: "Handcrafted genuine leather weekend bag with vintage brass hardware.",
    price: 189.99,
    originalPrice: 249.99,
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"],
    category: "Bags",
    stock: 25,
    rating: 4.9,
    reviewCount: 87,
    featured: true,
  },
  {
    name: "Minimalist Desk Lamp",
    description: "Modern LED desk lamp with adjustable brightness and color temperature.",
    price: 79.99,
    originalPrice: 99.99,
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"],
    category: "Home",
    stock: 100,
    rating: 4.5,
    reviewCount: 134,
    featured: false,
  },
  {
    name: "Organic Cotton T-Shirt",
    description: "Sustainable organic cotton t-shirt with a relaxed fit.",
    price: 39.99,
    originalPrice: 49.99,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
    category: "Clothing",
    stock: 200,
    rating: 4.4,
    reviewCount: 312,
    featured: true,
  },
  {
    name: "Ceramic Pour-Over Set",
    description: "Artisan ceramic pour-over coffee set with matching mug.",
    price: 64.99,
    originalPrice: 79.99,
    images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"],
    category: "Home",
    stock: 45,
    rating: 4.7,
    reviewCount: 98,
    featured: false,
  },
  {
    name: "Running Shoes Elite",
    description: "Lightweight running shoes with responsive cushioning technology.",
    price: 159.99,
    originalPrice: 199.99,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
    category: "Shoes",
    stock: 75,
    rating: 4.8,
    reviewCount: 421,
    featured: true,
  },
  {
    name: "Portable Bluetooth Speaker",
    description: "Waterproof portable speaker with 360-degree sound and 20-hour playtime.",
    price: 129.99,
    originalPrice: 159.99,
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"],
    category: "Electronics",
    stock: 60,
    rating: 4.6,
    reviewCount: 178,
    featured: false,
  },
]

export async function POST() {
  try {
    const db = await getDatabase()

    const existingProducts = await db.collection("products").countDocuments()
    if (existingProducts > 0) {
      return NextResponse.json({ message: "Database already seeded" })
    }

    const adminPassword = await hashPassword("admin123")
    const sellerPassword = await hashPassword("seller123")

    const adminResult = await db.collection("users").insertOne({
      name: "Admin User",
      email: "admin@store.com",
      password: adminPassword,
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    const sellerResult = await db.collection("users").insertOne({
      name: "Demo Seller",
      email: "seller@store.com",
      password: sellerPassword,
      role: "seller",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    const productsWithSeller = sampleProducts.map((product) => ({
      ...product,
      sellerId: sellerResult.insertedId,
      sellerName: "Demo Seller",
      createdAt: new Date(),
      updatedAt: new Date(),
    }))

    await db.collection("products").insertMany(productsWithSeller)

    return NextResponse.json({
      message: "Database seeded successfully",
      admin: { email: "admin@store.com", password: "admin123" },
      seller: { email: "seller@store.com", password: "seller123" },
    })
  } catch (error) {
    console.error("Seed error:", error)
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 })
  }
}
