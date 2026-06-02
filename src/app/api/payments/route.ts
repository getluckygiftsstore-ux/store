import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, currency, paymentMethod } = body

    return NextResponse.json({ 
      success: true, 
      message: "Payment processed",
      amount,
      currency,
      paymentMethod 
    })
  } catch (error) {
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}
