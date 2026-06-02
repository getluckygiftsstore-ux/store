import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// GET /api/jobs/[id] - Get single job
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data: job, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", params.id)
      .single()

    if (error || !job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    const parsedJob = {
      ...job,
      requirements: JSON.parse(job.requirements || "[]"),
    }

    return NextResponse.json(parsedJob)
  } catch (error) {
    console.error("GET /api/jobs/[id] error:", error)
    return NextResponse.json({ error: "Failed to fetch job" }, { status: 500 })
  }
}

// PUT /api/jobs/[id] - Update job (admin only)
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
    const { title, department, location, type, salary, description, requirements, status } = body

    const updateData: any = {}
    if (title !== undefined) updateData.title = title
    if (department !== undefined) updateData.department = department
    if (location !== undefined) updateData.location = location
    if (type !== undefined) updateData.type = type
    if (salary !== undefined) updateData.salary = salary
    if (description !== undefined) updateData.description = description
    if (requirements !== undefined) updateData.requirements = JSON.stringify(requirements)
    if (status !== undefined) updateData.status = status

    const { data: job, error } = await supabase
      .from("jobs")
      .update(updateData)
      .eq("id", params.id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(job)
  } catch (error) {
    console.error("PUT /api/jobs/[id] error:", error)
    return NextResponse.json({ error: "Failed to update job" }, { status: 500 })
  }
}

// DELETE /api/jobs/[id] - Delete job (admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { error } = await supabase.from("jobs").delete().eq("id", params.id)

    if (error) throw error

    return NextResponse.json({ message: "Job deleted successfully" })
  } catch (error) {
    console.error("DELETE /api/jobs/[id] error:", error)
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 })
  }
}
