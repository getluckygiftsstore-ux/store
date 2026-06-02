import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// GET - List all FAQs
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .order("sort_order", { ascending: true })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data || [])
  } catch (err: any) {
    console.error("API error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST - Create new FAQ
export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { data, error } = await supabase
      .from("faqs")
      .insert([body])
      .select()
      .single()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (err: any) {
    console.error("API error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
