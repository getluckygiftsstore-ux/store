"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, ChevronRight, Search, Filter,
  CheckCircle, XCircle, Clock, Truck, Eye, ArrowUpDown,
  ArrowUp, ArrowDown, Download, FileSpreadsheet,
  ChevronLeft, ChevronFirst, ChevronLast, Calendar,
  DollarSign, PackageCheck, TrendingUp,
  Edit3, Save, X, AlertTriangle, Printer,
  Phone, Mail, MapPin, Trash2, Home, Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

const statusConfig = {
  delivered: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", label: "Delivered" },
  shipped: { icon: Truck, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", label: "Shipped" },
  processing: { icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", label: "Processing" },
  pending: { icon: Clock, color: "text-luxury-gold-400", bg: "bg-luxury-gold-500/10", border: "border-luxury-gold-500/20", label: "Pending" },
  cancelled: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", label: "Cancelled" },
}

const paymentConfig = {
  paid: { color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", label: "Paid" },
  pending: { color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", label: "Pending" },
  refunded: { color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", label: "Refunded" },
}

// Helper to format Supabase order to match component expectations
function formatOrder(raw) {
  const items = Array.isArray(raw.items) 
    ? raw.items.map(i => i.productName || i.name || "Item")
    : ["Item"]

  const address = raw.shipping_address 
    ? `${raw.shipping_address.city || ""}, ${raw.shipping_address.country || ""}`
    : raw.address || ""

  return {
    id: raw.order_number || raw.id?.slice(0, 8).toUpperCase(),
    _rawId: raw.id,
    customer: raw.customer_name || "Unknown",
    email: raw.email || "",
    items,
    total: Number(raw.total) || 0,
    status: raw.status || "pending",
    paymentStatus: raw.payment_status || "pending",
    date: raw.created_at ? raw.created_at.split("T")[0] : "",
    phone: raw.phone || "",
    address,
    notes: raw.notes || "",
  }
}

export default function AdminOrdersPage() {
  const pathname = usePathname()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const [sortConfig, setSortConfig] = useState({ key: "date", direction: "desc" })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)

  const [showViewModal, setShowViewModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [editStatus, setEditStatus] = useState("")
  const [editPaymentStatus, setEditPaymentStatus] = useState("")

  // Fetch orders from API
  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true)
        const res = await fetch("/api/orders")
        if (!res.ok) throw new Error("Failed to fetch orders")
        const data = await res.json()
        const formatted = (data || []).map(formatOrder)
        setOrders(formatted)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const stats = useMemo(() => {
    const total = orders.length
    const delivered = orders.filter(o => o.status === "delivered").length
    const pending = orders.filter(o => o.status === "pending").length
    const cancelled = orders.filter(o => o.status === "cancelled").length
    const revenue = orders.filter(o => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0)
    return { total, delivered, pending, cancelled, revenue }
  }, [orders])

  const handleSort = (key) => {
    let direction = "asc"
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
    setCurrentPage(1)
  }

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground/50" />
    }
    return sortConfig.direction === "asc" 
      ? <ArrowUp className="w-3.5 h-3.5 text-luxury-gold-400" />
      : <ArrowDown className="w-3.5 h-3.5 text-luxury-gold-400" />
  }

  const filteredOrders = useMemo(() => {
    let filtered = [...orders]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(o => 
        o.customer.toLowerCase().includes(q) || 
        o.id.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(o => o.status === statusFilter)
    }

    if (dateFrom) {
      filtered = filtered.filter(o => o.date >= dateFrom)
    }
    if (dateTo) {
      filtered = filtered.filter(o => o.date <= dateTo)
    }

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aVal = a[sortConfig.key]
        let bVal = b[sortConfig.key]

        if (typeof aVal === "string") {
          aVal = aVal.toLowerCase()
          bVal = bVal.toLowerCase()
        }

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1
        return 0
      })
    }

    return filtered
  }, [orders, searchQuery, statusFilter, dateFrom, dateTo, sortConfig])

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentOrders = filteredOrders.slice(startIndex, endIndex)

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i)
        pages.push("...")
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push("...")
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push("...")
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i)
        pages.push("...")
        pages.push(totalPages)
      }
    }
    return pages
  }

  const exportToCSV = () => {
    const headers = ["Order ID", "Customer", "Email", "Phone", "Items", "Total", "Status", "Payment", "Date", "Address", "Notes"]

    const rows = filteredOrders.map(o => [
      o.id, o.customer, o.email, o.phone, o.items.join("; "),
      o.total, o.status, o.paymentStatus, o.date, o.address, o.notes
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => '"' + String(cell) + '"').join(","))
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "orders_" + new Date().toISOString().split("T")[0] + ".csv"
    link.click()
  }

  const handlePrintInvoice = (order) => {
    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const status = statusConfig[order.status]
    const payment = paymentConfig[order.paymentStatus]

    const invoiceHTML = `<!DOCTYPE html>
<html dir="ltr">
<head>
  <meta charset="UTF-8">
  <title>Invoice ${order.id}</title>
  <style>
    @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap");
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Inter", -apple-system, sans-serif; background: #fff; color: #1a1a1a; line-height: 1.6; }
    .invoice-container { max-width: 800px; margin: 0 auto; padding: 40px; }
    .invoice-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 3px solid #d4af37; }
    .brand-section { display: flex; align-items: center; gap: 15px; }
    .brand-logo { width: 60px; height: 60px; background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 30px; }
    .brand-info h1 { font-size: 28px; font-weight: 800; background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 4px; }
    .brand-info p { color: #888; font-size: 13px; }
    .invoice-meta { text-align: right; }
    .invoice-meta h2 { font-size: 32px; font-weight: 800; color: #d4af37; margin-bottom: 8px; }
    .invoice-meta .invoice-id { font-family: "Courier New", monospace; font-size: 16px; font-weight: 600; color: #333; background: #f8f8f8; padding: 6px 14px; border-radius: 6px; display: inline-block; }
    .invoice-meta .invoice-date { color: #888; font-size: 14px; margin-top: 8px; }
    .status-row { display: flex; gap: 12px; margin-bottom: 30px; }
    .status-badge { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; }
    .status-delivered { background: #dcfce7; color: #166534; }
    .status-shipped { background: #dbeafe; color: #1e40af; }
    .status-processing { background: #fef9c3; color: #854d0e; }
    .status-pending { background: #fef3c7; color: #92400e; }
    .status-cancelled { background: #fee2e2; color: #991b1b; }
    .payment-paid { background: #dcfce7; color: #166534; }
    .payment-pending { background: #fef9c3; color: #854d0e; }
    .payment-refunded { background: #fee2e2; color: #991b1b; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 40px; }
    .info-box { background: #fafafa; border-radius: 12px; padding: 24px; border: 1px solid #eee; }
    .info-box h3 { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #d4af37; margin-bottom: 16px; }
    .info-box .name { font-size: 18px; font-weight: 700; color: #1a1a1a; margin-bottom: 8px; }
    .info-box .detail { display: flex; align-items: center; gap: 8px; color: #666; font-size: 14px; margin-bottom: 6px; }
    .items-section { margin-bottom: 30px; }
    .items-section h3 { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #d4af37; margin-bottom: 16px; }
    .items-table { width: 100%; border-collapse: collapse; }
    .items-table thead { background: #1a1a1a; }
    .items-table th { color: #d4af37; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 14px 16px; text-align: left; }
    .items-table td { padding: 16px; border-bottom: 1px solid #eee; font-size: 14px; }
    .items-table tr:last-child td { border-bottom: 2px solid #1a1a1a; }
    .item-name { font-weight: 600; color: #1a1a1a; }
    .item-number { color: #888; font-family: "Courier New", monospace; }
    .totals-section { display: flex; justify-content: flex-end; margin-bottom: 40px; }
    .totals-box { min-width: 300px; }
    .total-row { display: flex; justify-content: space-between; padding: 10px 0; font-size: 14px; color: #666; }
    .total-row.grand-total { border-top: 2px solid #d4af37; margin-top: 10px; padding-top: 16px; font-size: 20px; font-weight: 800; color: #1a1a1a; }
    .total-row.grand-total .amount { color: #d4af37; font-size: 24px; }
    .invoice-footer { border-top: 1px solid #eee; padding-top: 30px; text-align: center; }
    .invoice-footer p { color: #888; font-size: 13px; margin-bottom: 8px; }
    .invoice-footer .thank-you { font-size: 18px; font-weight: 700; color: #d4af37; margin-top: 16px; }
    .notes-box { background: #fef9c3; border: 1px solid #fde047; border-radius: 8px; padding: 16px; margin-bottom: 30px; }
    .notes-box h4 { font-size: 12px; font-weight: 700; color: #854d0e; margin-bottom: 8px; }
    .notes-box p { color: #854d0e; font-size: 14px; }
    .print-btn { position: fixed; bottom: 30px; right: 30px; background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%); color: white; border: none; padding: 14px 28px; border-radius: 12px; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3); display: flex; align-items: center; gap: 10px; transition: transform 0.2s; }
    .print-btn:hover { transform: translateY(-2px); }
    @media print { .print-btn { display: none; } body { background: white; } .invoice-container { padding: 20px; } }
  </style>
</head>
<body>
  <div class="invoice-container">
    <div class="invoice-header">
      <div class="brand-section">
        <div class="brand-logo">&#x1F451;</div>
        <div class="brand-info">
          <h1>LUCKYGIFTS</h1>
          <p>Luxury Prize Draw Platform</p>
        </div>
      </div>
      <div class="invoice-meta">
        <h2>INVOICE</h2>
        <div class="invoice-id">${order.id}</div>
        <div class="invoice-date">${order.date}</div>
      </div>
    </div>

    <div class="status-row">
      <span class="status-badge status-${order.status}">${status.label}</span>
      <span class="status-badge payment-${order.paymentStatus}">${payment.label}</span>
    </div>

    <div class="info-grid">
      <div class="info-box">
        <h3>&#x1F464; Bill To</h3>
        <div class="name">${order.customer}</div>
        <div class="detail">&#x2709; ${order.email}</div>
        <div class="detail">&#x260E; ${order.phone}</div>
        <div class="detail">&#x1F4CD; ${order.address}</div>
      </div>
      <div class="info-box">
        <h3>&#x1F3E2; From</h3>
        <div class="name">LUCKYGIFTS</div>
        <div class="detail">&#x2709; support@luckygifts.com</div>
        <div class="detail">&#x260E; +966 50 000 0000</div>
        <div class="detail">&#x1F4CD; Riyadh, Saudi Arabia</div>
      </div>
    </div>

    ${order.notes ? `<div class="notes-box"><h4>&#x26A0; Notes</h4><p>${order.notes}</p></div>` : ""}

    <div class="items-section">
      <h3>&#x1F4E6; Order Items</h3>
      <table class="items-table">
        <thead>
          <tr><th>#</th><th>Item</th><th style="text-align:right">Qty</th><th style="text-align:right">Unit Price</th><th style="text-align:right">Amount</th></tr>
        </thead>
        <tbody>
          ${order.items.map((item, idx) => {
            const unitPrice = Math.round(order.total / order.items.length)
            return `<tr><td class="item-number">${String(idx + 1).padStart(2, "0")}</td><td class="item-name">${item}</td><td style="text-align:right">1</td><td style="text-align:right">$${unitPrice.toLocaleString()}</td><td style="text-align:right; font-weight:600">$${unitPrice.toLocaleString()}</td></tr>`
          }).join("")}
        </tbody>
      </table>
    </div>

    <div class="totals-section">
      <div class="totals-box">
        <div class="total-row"><span>Subtotal</span><span>$${order.total.toLocaleString()}</span></div>
        <div class="total-row"><span>Tax (0%)</span><span>$0</span></div>
        <div class="total-row"><span>Shipping</span><span>Free</span></div>
        <div class="total-row grand-total"><span>Total</span><span class="amount">$${order.total.toLocaleString()}</span></div>
      </div>
    </div>

    <div class="invoice-footer">
      <p>Thank you for choosing LUCKYGIFTS</p>
      <p>For any inquiries, please contact support@luckygifts.com</p>
      <div class="thank-you">Thank You!</div>
    </div>
  </div>

  <button class="print-btn" onclick="window.print()">&#x1F5A8; Print Invoice</button>
</body>
</html>`

    printWindow.document.write(invoiceHTML)
    printWindow.document.close()
  }

  const openViewModal = (order) => {
    setSelectedOrder(order)
    setShowViewModal(true)
  }

  const openEditModal = (order) => {
    setSelectedOrder(order)
    setEditStatus(order.status)
    setEditPaymentStatus(order.paymentStatus)
    setShowEditModal(true)
  }

  const handleSaveEdit = async () => {
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedOrder._rawId,
          status: editStatus,
          payment_status: editPaymentStatus,
        }),
      })
      if (!res.ok) throw new Error("Failed to update")

      setOrders(prev => prev.map(o => 
        o._rawId === selectedOrder._rawId 
          ? { ...o, status: editStatus, paymentStatus: editPaymentStatus }
          : o
      ))
      setShowEditModal(false)
      setSelectedOrder(null)
    } catch (err) {
      alert("Error updating order: " + err.message)
    }
  }

  const openDeleteModal = (order) => {
    setSelectedOrder(order)
    setShowDeleteModal(true)
  }

  const handleDeleteOrder = async () => {
    try {
      const res = await fetch(`/api/orders?id=${selectedOrder._rawId}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete")

      setOrders(prev => prev.filter(o => o._rawId !== selectedOrder._rawId))
      setShowDeleteModal(false)
      setSelectedOrder(null)
      const newTotal = orders.length - 1
      const newTotalPages = Math.ceil(newTotal / itemsPerPage)
      if (currentPage > newTotalPages) setCurrentPage(Math.max(1, newTotalPages))
    } catch (err) {
      alert("Error deleting order: " + err.message)
    }
  }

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
            <span className="text-sm text-muted-foreground">ahazatb@gmail.com</span>
            <Link href="/" className="p-2 text-muted-foreground hover:text-luxury-gold-400 transition-colors">
              <LogOut className="w-5 h-5" />
            </Link>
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
                  pathname === link.href
                    ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-blue-900/50 hover:text-foreground"
                )}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
                {pathname === link.href && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-display mb-2">Orders</h1>
              <p className="text-muted-foreground">Manage and track customer orders</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={exportToCSV}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 transition-all text-sm">
                <FileSpreadsheet className="w-4 h-4" />
                Export CSV
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
              <span className="ml-3 text-muted-foreground">Loading orders...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20 text-red-400">
              <AlertTriangle className="w-8 h-8 mr-3" />
              <span>Error: {error}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="luxury-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-luxury-gold-500/10 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-luxury-gold-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stats.total}</p>
                      <p className="text-xs text-muted-foreground">Total Orders</p>
                    </div>
                  </div>
                </div>
                <div className="luxury-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <PackageCheck className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-400">{stats.delivered}</p>
                      <p className="text-xs text-muted-foreground">Delivered</p>
                    </div>
                  </div>
                </div>
                <div className="luxury-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
                      <p className="text-xs text-muted-foreground">Pending</p>
                    </div>
                  </div>
                </div>
                <div className="luxury-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-luxury-gold-500/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-luxury-gold-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-luxury-gold-400">${stats.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Total Revenue</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
                  <input
                    type="text"
                    placeholder="Search by customer, order ID, or email..."
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                    className="luxury-input w-full pl-12"
                  />
                </div>
                <select 
                  value={statusFilter} 
                  onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
                  className="luxury-input w-full lg:w-48"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-luxury-gold-400" />
                  <input 
                    type="date" 
                    value={dateFrom}
                    onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1) }}
                    className="luxury-input w-full lg:w-40 text-sm"
                  />
                  <span className="text-muted-foreground">to</span>
                  <input 
                    type="date" 
                    value={dateTo}
                    onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1) }}
                    className="luxury-input w-full lg:w-40 text-sm"
                  />
                  {(dateFrom || dateTo) && (
                    <button 
                      onClick={() => { setDateFrom(""); setDateTo(""); setCurrentPage(1) }}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="text-foreground font-medium">{startIndex + 1}-{Math.min(endIndex, filteredOrders.length)}</span> of <span className="text-foreground font-medium">{filteredOrders.length}</span> orders
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show:</span>
                  <select 
                    value={itemsPerPage} 
                    onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1) }}
                    className="luxury-input py-1 px-2 text-sm w-20"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>

              <div className="luxury-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="luxury-table">
                    <thead>
                      <tr>
                        <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("id")}>
                          <div className="flex items-center gap-1.5">Order ID <SortIcon columnKey="id" /></div>
                        </th>
                        <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("customer")}>
                          <div className="flex items-center gap-1.5">Customer <SortIcon columnKey="customer" /></div>
                        </th>
                        <th>Items</th>
                        <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("total")}>
                          <div className="flex items-center gap-1.5">Total <SortIcon columnKey="total" /></div>
                        </th>
                        <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("status")}>
                          <div className="flex items-center gap-1.5">Status <SortIcon columnKey="status" /></div>
                        </th>
                        <th>Payment</th>
                        <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("date")}>
                          <div className="flex items-center gap-1.5">Date <SortIcon columnKey="date" /></div>
                        </th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentOrders.map((order) => {
                        const status = statusConfig[order.status]
                        const payment = paymentConfig[order.paymentStatus]
                        return (
                          <tr key={order._rawId}>
                            <td className="font-mono text-luxury-gold-400 font-medium">{order.id}</td>
                            <td>
                              <div>
                                <p className="font-medium">{order.customer}</p>
                                <p className="text-xs text-muted-foreground">{order.email}</p>
                              </div>
                            </td>
                            <td>
                              <span className="text-sm">{order.items.length} item{order.items.length > 1 ? "s" : ""}</span>
                              <p className="text-xs text-muted-foreground truncate max-w-[150px]">{order.items.join(", ")}</p>
                            </td>
                            <td className="font-semibold">${order.total.toLocaleString()}</td>
                            <td>
                              <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border", status.bg, status.color, status.border)}>
                                <status.icon className="w-3 h-3" />
                                {status.label}
                              </span>
                            </td>
                            <td>
                              <span className={cn("px-2 py-1 rounded-full text-xs font-medium border", payment.bg, payment.color, payment.border)}>
                                {payment.label}
                              </span>
                            </td>
                            <td className="text-muted-foreground">{order.date}</td>
                            <td>
                              <div className="flex items-center gap-1.5">
                                <button onClick={() => openViewModal(order)}
                                  className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-luxury-gold-500/10 text-luxury-gold-400 transition-colors"
                                  title="View">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button onClick={() => openEditModal(order)}
                                  className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-blue-500/10 text-blue-400 transition-colors"
                                  title="Edit">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button onClick={() => handlePrintInvoice(order)}
                                  className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-purple-500/10 text-purple-400 transition-colors"
                                  title="Print Invoice">
                                  <Printer className="w-4 h-4" />
                                </button>
                                <button onClick={() => openDeleteModal(order)}
                                  className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-red-500/10 text-red-400 transition-colors"
                                  title="Delete">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                {currentOrders.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No orders found</p>
                  </div>
                )}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <p className="text-sm text-muted-foreground">
                    Page <span className="text-foreground font-medium">{currentPage}</span> of <span className="text-foreground font-medium">{totalPages}</span>
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <ChevronFirst className="w-4 h-4" />
                    </button>
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    {getPageNumbers().map((page, idx) => (
                      page === "..." ? (
                        <span key={idx} className="px-2 text-muted-foreground">...</span>
                      ) : (
                        <button key={idx} onClick={() => setCurrentPage(page)}
                          className={cn("w-9 h-9 rounded-lg text-sm font-medium transition-all",
                            currentPage === page
                              ? "bg-luxury-gold-500/20 text-luxury-gold-400 border border-luxury-gold-500/30"
                              : "border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30"
                          )}>
                          {page}
                        </button>
                      )
                    ))}
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <ChevronLast className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          <AnimatePresence>
            {showViewModal && selectedOrder && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="luxury-card w-full max-w-lg"
                >
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <Eye className="w-5 h-5 text-luxury-gold-400" />
                      Order Details
                    </h2>
                    <button onClick={() => setShowViewModal(false)}
                      className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-lg text-luxury-gold-400 font-bold">{selectedOrder.id}</span>
                      <span className="text-muted-foreground">{selectedOrder.date}</span>
                    </div>

                    <div className="flex gap-2">
                      {(() => {
                        const s = statusConfig[selectedOrder.status]
                        return (
                          <span className={cn("inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium border", s.bg, s.color, s.border)}>
                            <s.icon className="w-4 h-4" /> {s.label}
                          </span>
                        )
                      })()}
                      {(() => {
                        const p = paymentConfig[selectedOrder.paymentStatus]
                        return (
                          <span className={cn("px-3 py-1.5 rounded-full text-sm font-medium border", p.bg, p.color, p.border)}>
                            {p.label}
                          </span>
                        )
                      })()}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">{selectedOrder.customer}</h3>
                      <div className="grid grid-cols-1 gap-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="w-4 h-4 text-luxury-gold-400" />
                          <span className="text-foreground">{selectedOrder.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="w-4 h-4 text-luxury-gold-400" />
                          <span className="text-foreground">{selectedOrder.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4 text-luxury-gold-400" />
                          <span className="text-foreground">{selectedOrder.address}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Items</p>
                      <div className="space-y-2">
                        {selectedOrder.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-luxury-blue-900/20">
                            <span className="font-medium">{item}</span>
                            <Package className="w-4 h-4 text-luxury-gold-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20">
                      <span className="font-medium">Total Amount</span>
                      <span className="text-2xl font-bold text-luxury-gold-400">${selectedOrder.total.toLocaleString()}</span>
                    </div>

                    {selectedOrder.notes && (
                      <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/10">
                        <p className="text-xs text-yellow-400 uppercase tracking-wider mb-1">Notes</p>
                        <p className="text-sm">{selectedOrder.notes}</p>
                      </div>
                    )}

                    <button 
                      onClick={() => { setShowViewModal(false); handlePrintInvoice(selectedOrder); }}
                      className="w-full luxury-button flex items-center justify-center gap-2"
                    >
                      <Printer className="w-5 h-5" /> Print Invoice
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showEditModal && selectedOrder && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="luxury-card w-full max-w-md"
                >
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-blue-400" />
                      Edit Order Status
                    </h2>
                    <button onClick={() => setShowEditModal(false)}
                      className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="p-3 rounded-lg bg-luxury-blue-900/20 mb-4">
                      <p className="text-sm text-muted-foreground">Order</p>
                      <p className="font-mono text-luxury-gold-400 font-bold">{selectedOrder.id}</p>
                      <p className="text-sm">{selectedOrder.customer}</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Order Status</label>
                      <select 
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="luxury-input w-full"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Payment Status</label>
                      <select 
                        value={editPaymentStatus}
                        onChange={(e) => setEditPaymentStatus(e.target.value)}
                        className="luxury-input w-full"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => setShowEditModal(false)} className="luxury-outline-button px-6">
                        Cancel
                      </button>
                      <button onClick={handleSaveEdit}
                        className="luxury-button flex items-center gap-2 px-6 bg-blue-500 hover:bg-blue-600">
                        <Save className="w-4 h-4" /> Save Changes
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showDeleteModal && selectedOrder && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="luxury-card w-full max-w-md"
                >
                  <div className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">Delete Order?</h3>
                      <p className="text-muted-foreground">
                        Are you sure you want to delete order <span className="text-foreground font-medium font-mono">{selectedOrder.id}</span> for <span className="text-foreground font-medium">{selectedOrder.customer}</span>?
                        This action cannot be undone.
                      </p>
                    </div>

                    <div className="flex gap-3 justify-center pt-2">
                      <button onClick={() => setShowDeleteModal(false)} className="luxury-outline-button px-6">
                        Cancel
                      </button>
                      <button onClick={handleDeleteOrder}
                        className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors flex items-center gap-2">
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
