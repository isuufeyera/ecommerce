import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

// Verify and complete payment (mock implementation)
export async function POST(request: NextRequest) {
  try {
    const { orderId, transactionId, paymentMethod } = await request.json()

    if (!orderId || !transactionId) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    // For demo purposes, simulate successful payment verification
    // In production, verify with actual payment provider
    const isVerified = true

    if (isVerified) {
      await db.collection("orders").updateOne(
        { _id: new ObjectId(orderId) },
        {
          $set: {
            paymentStatus: "paid",
            status: "processing",
            paymentVerifiedAt: new Date(),
            updatedAt: new Date(),
          },
        }
      )

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully",
      })
    } else {
      return NextResponse.json({
        success: false,
        message: "Payment verification failed",
      })
    }
  } catch (error) {
    console.error("Payment verification error:", error)
    return NextResponse.json(
      { success: false, message: "Verification failed" },
      { status: 500 }
    )
  }
}
