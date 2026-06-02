import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// GET /api/benefits - List all benefits (public sees only active)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const admin = searchParams.get("admin")

    const session = await getServerSession(authOptions)
    const isAdmin = session?.user?.role === "ADMIN"

    let query = supabase.from("benefits").select("*")

    if (!isAdmin || !admin) {
      query = query.eq("is_active", true)
    }

    const { data: benefits, error } = await query.order("display_order", { ascending: true })

    if (error) throw error

    return NextResponse.json(benefits || [])
  } catch (error) {
    console.error("GET /api/benefits error:", error)
    return NextResponse.json({ error: "Failed to fetch benefits" }, { status: 500 })
  }
}

// POST /api/benefits - Create benefit (admin only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { icon, title, description, display_order, is_active } = body

    const { data, error } = await supabase
      .from("benefits")
      .insert({ icon, title, description, display_order: display_order || 0, is_active: is_active ?? true })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error("POST /api/benefits error:", error)
    return NextResponse.json({ error: "Failed to create benefit" }, { status: 500 })
  }
}
