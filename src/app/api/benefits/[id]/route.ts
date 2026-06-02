import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// PUT /api/benefits/[id] - Update benefit (admin only)
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { icon, title, description, display_order, is_active } = body

    const updateData: any = {}
    if (icon !== undefined) updateData.icon = icon
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (display_order !== undefined) updateData.display_order = display_order
    if (is_active !== undefined) updateData.is_active = is_active

    const { data, error } = await supabase
      .from("benefits")
      .update(updateData)
      .eq("id", params.id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("PUT /api/benefits/[id] error:", error)
    return NextResponse.json({ error: "Failed to update benefit" }, { status: 500 })
  }
}

// DELETE /api/benefits/[id] - Delete benefit (admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { error } = await supabase.from("benefits").delete().eq("id", params.id)

    if (error) throw error

    return NextResponse.json({ message: "Benefit deleted successfully" })
  } catch (error) {
    console.error("DELETE /api/benefits/[id] error:", error)
    return NextResponse.json({ error: "Failed to delete benefit" }, { status: 500 })
  }
}
