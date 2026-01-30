import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

// Mock Telebirr Payment Integration
// In production, replace with actual Telebirr API integration

interface TelebirrPaymentRequest {
  orderId: string
  amount: number
  phoneNumber: string
  customerName: string
}

interface TelebirrPaymentResponse {
  success: boolean
  transactionId?: string
  message: string
  paymentUrl?: string
}

// Simulate Telebirr payment initiation
export async function POST(request: NextRequest) {
  try {
    const body: TelebirrPaymentRequest = await request.json()
    const { orderId, amount, phoneNumber, customerName } = body

    // Validate required fields
    if (!orderId || !amount || !phoneNumber) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      )
    }

    // Validate Ethiopian phone number format
    const phoneRegex = /^(\+251|0)?9\d{8}$/
    if (!phoneRegex.test(phoneNumber)) {
      return NextResponse.json(
        { success: false, message: "Invalid Ethiopian phone number" },
        { status: 400 }
      )
    }

    // Generate mock transaction ID
    const transactionId = `TLB${Date.now()}${Math.random().toString(36).substring(2, 8).toUpperCase()}`

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In production, you would call the actual Telebirr API here:
    // const telebirrResponse = await fetch('https://api.telebirr.com/v1/payments', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.TELEBIRR_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({
    //     appId: process.env.TELEBIRR_APP_ID,
    //     notifyUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/telebirr/webhook`,
    //     returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/orders/${orderId}`,
    //     amount,
    //     phoneNumber,
    //     subject: `Order ${orderId}`,
    //     nonce: transactionId
    //   })
    // })

    // Update order with payment information
    const db = await getDatabase()
    await db.collection("orders").updateOne(
      { _id: new ObjectId(orderId) },
      {
        $set: {
          paymentMethod: "telebirr",
          paymentStatus: "pending",
          telebirrTransactionId: transactionId,
          telebirrPhoneNumber: phoneNumber,
          updatedAt: new Date(),
        },
      }
    )

    // Mock successful response
    const response: TelebirrPaymentResponse = {
      success: true,
      transactionId,
      message: "Payment initiated successfully. Please check your phone for the Telebirr prompt.",
      // In production, this would be the actual Telebirr payment URL
      paymentUrl: `telebirr://pay?amount=${amount}&ref=${transactionId}`,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Telebirr payment error:", error)
    return NextResponse.json(
      { success: false, message: "Payment initiation failed" },
      { status: 500 }
    )
  }
}

// Webhook endpoint for Telebirr payment notifications
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { transactionId, status, orderId } = body

    // In production, verify the webhook signature from Telebirr
    // const signature = request.headers.get('x-telebirr-signature')
    // verifySignature(signature, body)

    const db = await getDatabase()
    
    const paymentStatus = status === "COMPLETED" ? "paid" : status === "FAILED" ? "failed" : "pending"
    const orderStatus = status === "COMPLETED" ? "processing" : "pending"

    await db.collection("orders").updateOne(
      { telebirrTransactionId: transactionId },
      {
        $set: {
          paymentStatus,
          status: orderStatus,
          updatedAt: new Date(),
        },
      }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Telebirr webhook error:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
