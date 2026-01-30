import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET(request: Request) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const limit = parseInt(searchParams.get("limit") || "20")
    const page = parseInt(searchParams.get("page") || "1")

    const db = await getDatabase()

    const query: Record<string, unknown> = {}

    if (session.role === "customer") {
      query.userId = new ObjectId(session.id)
    } else if (session.role === "seller") {
      query["items.sellerId"] = new ObjectId(session.id)
    }

    if (status) query.status = status

    const skip = (page - 1) * limit

    const orders = await db
      .collection("orders")
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray()

    const total = await db.collection("orders").countDocuments(query)

    return NextResponse.json({
      orders: orders.map((o) => ({
        ...o,
        _id: o._id.toString(),
        userId: o.userId.toString(),
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Failed to fetch orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { items, shippingAddress, paymentMethod } = body

    if (!items || !items.length || !shippingAddress) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()

    const total = items.reduce(
      (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
      0
    )

    const order = {
      userId: new ObjectId(session.id),
      items: items.map(
        (item: { productId: string; sellerId: string; name: string; price: number; quantity: number; image: string }) => ({
          ...item,
          productId: new ObjectId(item.productId),
          sellerId: new ObjectId(item.sellerId),
        })
      ),
      total,
      status: "pending",
      shippingAddress,
      paymentMethod: paymentMethod || "cod",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("orders").insertOne(order)

    for (const item of items) {
      await db.collection("products").updateOne(
        { _id: new ObjectId(item.productId) },
        { $inc: { stock: -item.quantity } }
      )
    }

    return NextResponse.json({
      order: { ...order, _id: result.insertedId.toString() },
    })
  } catch (error) {
    console.error("Failed to create order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
