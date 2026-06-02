import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

const supabase = createClient(supabaseUrl, supabaseKey)

export async function GET() {
  try {
    // 1. Total Orders Count
    const { count: totalOrders, error: ordersErr } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true })

    if (ordersErr) throw ordersErr

    // 2. Total Revenue (sum of non-cancelled orders)
    const { data: revenueData, error: revenueErr } = await supabase
      .from("orders")
      .select("total")
      .neq("status", "cancelled")

    if (revenueErr) throw revenueErr

    const totalRevenue = revenueData?.reduce((sum, o) => sum + (Number(o.total) || 0), 0) || 0

    // 3. Total Customers (profiles table)
    const { count: totalCustomers, error: customersErr } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })

    if (customersErr) throw customersErr

    // 4. Total Products
    const { count: totalProducts, error: productsErr } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true })

    if (productsErr) throw productsErr

    // 5. Recent Orders (last 5)
    const { data: recentOrders, error: recentErr } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)

    if (recentErr) throw recentErr

    // 6. Orders by status for chart
    const { data: statusData, error: statusErr } = await supabase
      .from("orders")
      .select("status")

    if (statusErr) throw statusErr

    const statusCounts = {
      delivered: statusData?.filter(o => o.status === "delivered").length || 0,
      shipped: statusData?.filter(o => o.status === "shipped").length || 0,
      processing: statusData?.filter(o => o.status === "processing").length || 0,
      pending: statusData?.filter(o => o.status === "pending").length || 0,
      cancelled: statusData?.filter(o => o.status === "cancelled").length || 0,
    }

    // Format recent orders
    const formattedRecent = (recentOrders || []).map(o => {
      const items = Array.isArray(o.items) 
        ? o.items.map(i => i.productName || i.name || "Item")
        : ["Item"]
      const address = o.shipping_address 
        ? `${o.shipping_address.city || ""}, ${o.shipping_address.country || ""}`
        : ""
      return {
        id: o.order_number || o.id?.slice(0, 8).toUpperCase(),
        customer: o.customer_name || "Unknown",
        product: items[0] || "Item",
        amount: Number(o.total) || 0,
        status: o.status || "pending",
        date: o.created_at ? o.created_at.split("T")[0] : "",
      }
    })

    return NextResponse.json({
      stats: {
        totalSales: totalRevenue,
        totalOrders: totalOrders || 0,
        totalCustomers: totalCustomers || 0,
        totalProducts: totalProducts || 0,
        statusCounts,
      },
      recentOrders: formattedRecent,
    })

  } catch (err: any) {
    console.error("Dashboard API error:", err)
    return NextResponse.json(
      { error: err.message || "Failed to fetch dashboard data" },
      { status: 500 }
    )
  }
}
