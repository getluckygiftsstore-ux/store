import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

// GET /api/jobs - List all jobs (public sees only active)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get("status")
    const department = searchParams.get("department")

    // Check if admin
    const session = await getServerSession(authOptions)
    const isAdmin = session?.user?.role === "ADMIN"

    let query = supabase.from("jobs").select("*")

    // Public only sees active jobs
    if (!isAdmin) {
      query = query.eq("status", "active")
    } else if (status && status !== "all") {
      query = query.eq("status", status)
    }

    if (department && department !== "All") {
      query = query.eq("department", department)
    }

    const { data: jobs, error } = await query.order("posted_at", { ascending: false })

    if (error) throw error

    // Parse requirements JSON for each job
    const parsedJobs = jobs?.map((job) => ({
      ...job,
      requirements: JSON.parse(job.requirements || "[]"),
    })) || []

    return NextResponse.json(parsedJobs)
  } catch (error) {
    console.error("GET /api/jobs error:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

// POST /api/jobs - Create new job (admin only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { title, department, location, type, salary, description, requirements, status } = body

    const { data: job, error } = await supabase
      .from("jobs")
      .insert({
        title,
        department,
        location,
        type,
        salary,
        description,
        requirements: JSON.stringify(requirements || []),
        status: status || "active",
        posted_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(job, { status: 201 })
  } catch (error) {
    console.error("POST /api/jobs error:", error)
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 })
  }
}
