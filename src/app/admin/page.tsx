"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Users, Package, Settings, BarChart3,
  DollarSign, TrendingUp, TrendingDown, Crown, LogOut,
  CheckCircle, XCircle, Clock, Home, Loader2, AlertTriangle, Briefcase, Heart,
  HelpCircle, Mail, Info,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/about", icon: Info, label: "About Us" },
  { href: "/admin/jobs", icon: Briefcase, label: "Careers" },
  { href: "/admin/benefits", icon: Heart, label: "Benefits" },
  { href: "/admin/faq", icon: HelpCircle, label: "FAQ" },
  { href: "/admin/footercontacts", icon: Mail, label: "Footer Contacts" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

const statusConfig: Record<string, { icon: any; color: string; bg: string; label: string }> = {
  delivered: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10", label: "Delivered" },
  shipped: { icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10", label: "Shipped" },
  processing: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10", label: "Processing" },
  pending: { icon: Clock, color: "text-luxury-gold-400", bg: "bg-luxury-gold-500/10", label: "Pending" },
  cancelled: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10", label: "Cancelled" },
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    statusCounts: { delivered: 0, shipped: 0, processing: 0, pending: 0, cancelled: 0 },
  })
  const [recentOrders, setRecentOrders] = useState([])

  useEffect(() => {
    async function fetchDashboard() {
      try {
        setLoading(true)
        const res = await fetch("/api/dashboard")
        if (!res.ok) throw new Error("Failed to fetch dashboard data")
        const data = await res.json()
        setStats(data.stats)
        setRecentOrders(data.recentOrders || [])
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    if (status === "authenticated") {
      fetchDashboard()
    }
  }, [status])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-luxury-gold-500/30 border-t-luxury-gold-400 rounded-full animate-spin" />
      </div>
    )
  }

  if (!session || (session.user as any)?.role !== "ADMIN") {
    router.push("/")
    return null
  }

  const salesTrend = stats.totalSales > 0 ? "+12.5%" : "0%"
  const ordersTrend = stats.totalOrders > 0 ? "+8.2%" : "0%"
  const customersTrend = stats.totalCustomers > 0 ? "+15.3%" : "0%"
  const productsTrend = stats.totalProducts > 0 ? "+3.1%" : "0%"

  const statCards = [
    { label: "Total Sales", value: `$${stats.totalSales.toLocaleString()}`, change: salesTrend, trend: "up", icon: DollarSign },
    { label: "Total Orders", value: stats.totalOrders.toLocaleString(), change: ordersTrend, trend: "up", icon: ShoppingBag },
    { label: "Total Customers", value: stats.totalCustomers.toLocaleString(), change: customersTrend, trend: "up", icon: Users },
    { label: "Products", value: stats.totalProducts.toLocaleString(), change: productsTrend, trend: "up", icon: Package },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-luxury-blue-950/95 backdrop-blur-xl border-b border-luxury-blue-800/30">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg luxury-gradient-text">Admin Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{session.user?.email}</span>
            <button onClick={() => signOut({ callbackUrl: "/" })}
              className="p-2 text-muted-foreground hover:text-luxury-gold-400 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-luxury-blue-950 border-r border-luxury-blue-800/30 hidden lg:block">
          <nav className="p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  link.href === "/admin"
                    ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-blue-900/50 hover:text-foreground"
                )}>
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold font-display mb-6">
              Dashboard <span className="luxury-gradient-text">Overview</span>
            </h1>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
                <span className="ml-3 text-muted-foreground">Loading dashboard...</span>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center py-20 text-red-400">
                <AlertTriangle className="w-8 h-8 mr-3" />
                <span>Error: {error}</span>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {statCards.map((stat) => (
                    <div key={stat.label} className="luxury-card p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-lg bg-luxury-gold-500/10 flex items-center justify-center">
                          <stat.icon className="w-5 h-5 text-luxury-gold-400" />
                        </div>
                        <div className={cn("flex items-center gap-1 text-xs font-medium",
                          stat.trend === "up" ? "text-green-400" : "text-red-400")}>
                          {stat.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {stat.change}
                        </div>
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
                  {Object.entries(stats.statusCounts).map(([status, count]) => {
                    const s = statusConfig[status] || statusConfig.pending
                    return (
                      <div key={status} className="luxury-card p-4 flex items-center gap-3">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", s.bg)}>
                          <s.icon className={cn("w-5 h-5", s.color)} />
                        </div>
                        <div>
                          <p className="text-xl font-bold">{count}</p>
                          <p className={cn("text-xs", s.color)}>{s.label}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="luxury-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">Recent Orders</h2>
                    <Link href="/admin/orders" className="text-sm text-luxury-gold-400 hover:text-luxury-gold-300 transition-colors">
                      View All →
                    </Link>
                  </div>

                  {recentOrders.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <ShoppingBag className="w-10 h-10 mx-auto mb-2 opacity-50" />
                      <p>No orders yet</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-luxury-blue-800/30">
                            {["Order ID", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
                              <th key={h} className="text-left py-3 px-4 text-muted-foreground font-medium">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {recentOrders.map((order: any) => {
                            const s = statusConfig[order.status] || statusConfig.pending
                            return (
                              <tr key={order.id} className="border-b border-luxury-blue-800/20 hover:bg-luxury-blue-900/20 transition-colors">
                                <td className="py-3 px-4 text-luxury-gold-400 font-mono">{order.id}</td>
                                <td className="py-3 px-4">{order.customer}</td>
                                <td className="py-3 px-4 text-muted-foreground">{order.product}</td>
                                <td className="py-3 px-4 font-semibold">${order.amount.toLocaleString()}</td>
                                <td className="py-3 px-4">
                                  <span className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium", s.bg, s.color)}>
                                    <s.icon className="w-3 h-3" />
                                    {s.label}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
