import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// GET all settings
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Convert to key-value object
    const settings = data?.reduce((acc: any, item: any) => {
      acc[item.key] = item.value
      return acc
    }, {}) || {}

    return NextResponse.json(settings)
  } catch (err: any) {
    console.error("API error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST - Update settings
export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Update each setting
    for (const [key, value] of Object.entries(body)) {
      const { error } = await supabase
        .from("site_settings")
        .upsert({ key, value: value as string, updated_at: new Date().toISOString() })

      if (error) {
        console.error("Error updating", key, error)
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error("API error:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
