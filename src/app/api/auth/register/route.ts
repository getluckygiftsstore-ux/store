import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // 1. Sign up user via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name }
      }
    })

    console.log("Auth error:", authError)
    console.log("Auth data:", authData?.user?.id)

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ error: "Registration failed" }, { status: 400 })
    }

    // 2. Insert profile
    const role = email.toLowerCase() === "luckygiftsfinal@gmail.com" ? "ADMIN" : "USER"
    const { error: profileError } = await supabase
      .from("profiles")
      .upsert([{
        id: authData.user.id,
        full_name: name,
        email: email,
        role: role,
        vip_level: "None",
        ticket_balance: 0,
        status: "active"
      }])

    if (profileError) {
      console.error("Profile error:", profileError)
    }

    return NextResponse.json({
      message: "Account created successfully",
      userId: authData.user.id
    }, { status: 201 })

  } catch (error) {
    console.error("Register error:", error)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}
