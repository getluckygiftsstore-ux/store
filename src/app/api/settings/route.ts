import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing env variables:")
  console.error("URL:", supabaseUrl ? "OK" : "MISSING")
  console.error("KEY:", supabaseKey ? "OK" : "MISSING")
}

const supabase = createClient(supabaseUrl || "", supabaseKey || "")

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")

    if (error) {
      console.error("GET Error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const settings = data?.reduce((acc: any, item: any) => {
      acc[item.key] = item.value
      return acc
    }, {}) || {}

    return NextResponse.json(settings)
  } catch (err: any) {
    console.error("GET Exception:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log("POST body:", body)

    for (const [key, value] of Object.entries(body)) {
      const { error } = await supabase
        .from("site_settings")
        .upsert({ key, value: value as string }, { onConflict: "key" })

      if (error) {
        console.error(`Error updating ${key}:`, error)
        return NextResponse.json({ 
          error: `Failed to update ${key}: ${error.message}` 
        }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error("POST Exception:", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
