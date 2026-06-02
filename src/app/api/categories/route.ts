import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

const supabase = createClient(supabaseUrl, supabaseKey)

// GET all categories
export async function GET() {
  try {
    const { data: categories, error } = await supabase
      .from("categories")
      .select("*")
      .order("name", { ascending: true })

    if (error) throw error

    // Get product count for each category
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("category_id")

    if (productsError) throw productsError

    const categoriesWithCount = (categories || []).map(cat => ({
      ...cat,
      productCount: products?.filter(p => p.category_id === cat.id).length || 0
    }))

    return NextResponse.json(categoriesWithCount)
  } catch (err: any) {
    console.error("Categories API error:", err)
    return NextResponse.json(
      { error: err.message || "Failed to fetch categories" },
      { status: 500 }
    )
  }
}

// POST new category
export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { data, error } = await supabase
      .from("categories")
      .insert(body)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to create category" },
      { status: 500 }
    )
  }
}

// PATCH update category
export async function PATCH(request: Request) {
  try {
    const { id, ...updates } = await request.json()

    const { data, error } = await supabase
      .from("categories")
      .update(updates)
      .eq("id", id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to update category" },
      { status: 500 }
    )
  }
}

// DELETE category
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 })
    }

    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to delete category" },
      { status: 500 }
    )
  }
}
