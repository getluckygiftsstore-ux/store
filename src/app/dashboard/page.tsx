"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import {
  User, Package, MapPin, Settings, LogOut,
  ChevronRight, CheckCircle, XCircle, Clock, Truck,
  Plus, X, Edit, Trash2, Home, Building, Star, Loader2,
} from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { cn } from "@/lib/utils"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const sidebarItems = [
  { id: "overview",  icon: User,        label: "Overview" },
  { id: "orders",    icon: Package,     label: "My Orders" },
  { id: "addresses", icon: MapPin,      label: "Addresses" },
  { id: "settings",  icon: Settings,    label: "Settings" },
]

const statusConfig: Record<string, { icon: any; color: string; bg: string }> = {
  delivered:  { icon: CheckCircle, color: "text-green-400",         bg: "bg-green-500/10" },
  shipped:    { icon: Truck,       color: "text-blue-400",          bg: "bg-blue-500/10" },
  processing: { icon: Clock,       color: "text-yellow-400",        bg: "bg-yellow-500/10" },
  pending:    { icon: Clock,       color: "text-luxury-gold-400",   bg: "bg-luxury-gold-500/10" },
  cancelled:  { icon: XCircle,     color: "text-red-400",           bg: "bg-red-500/10" },
}

// ─── Address types ───────────────────────────────────────────────
interface Address {
  id: string
  label: string        // "Home" | "Work" | "Other"
  full_name: string
  phone: string
  street: string
  city: string
  state: string
  country: string
  zip: string
  is_default: boolean
}

const emptyForm = {
  label: "Home",
  full_name: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  country: "",
  zip: "",
  is_default: false,
}

// ─── Addresses Section ───────────────────────────────────────────
function AddressesSection({ userId }: { userId: string }) {
  const [addresses, setAddresses]       = useState<Address[]>([])
  const [loading, setLoading]           = useState(true)
  const [showModal, setShowModal]       = useState(false)
  const [editTarget, setEditTarget]     = useState<Address | null>(null)
  const [formData, setFormData]         = useState(emptyForm)
  const [saving, setSaving]             = useState(false)
  const [deleteId, setDeleteId]         = useState<string | null>(null)

  // fetch
  useEffect(() => {
    fetchAddresses()
  }, [userId])

  const fetchAddresses = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from("user_addresses")
      .select("*")
      .eq("user_id", userId)
      .order("is_default", { ascending: false })
    if (!error) setAddresses(data || [])
    setLoading(false)
  }

  const openAdd = () => {
    setEditTarget(null)
    setFormData(emptyForm)
    setShowModal(true)
  }

  const openEdit = (addr: Address) => {
    setEditTarget(addr)
    setFormData({
      label:      addr.label,
      full_name:  addr.full_name,
      phone:      addr.phone,
      street:     addr.street,
      city:       addr.city,
      state:      addr.state,
      country:    addr.country,
      zip:        addr.zip,
      is_default: addr.is_default,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!formData.full_name || !formData.street || !formData.city) return
    setSaving(true)

    // if setting as default, unset others first
    if (formData.is_default) {
      await supabase
        .from("user_addresses")
        .update({ is_default: false })
        .eq("user_id", userId)
    }

    if (editTarget) {
      const { error } = await supabase
        .from("user_addresses")
        .update({ ...formData })
        .eq("id", editTarget.id)
      if (error) { alert(error.message); setSaving(false); return }
    } else {
      const { error } = await supabase
        .from("user_addresses")
        .insert([{ ...formData, user_id: userId }])
      if (error) { alert(error.message); setSaving(false); return }
    }

    await fetchAddresses()
    setShowModal(false)
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("user_addresses")
      .delete()
      .eq("id", id)
    if (error) { alert(error.message); return }
    setAddresses(prev => prev.filter(a => a.id !== id))
    setDeleteId(null)
  }

  const handleSetDefault = async (id: string) => {
    await supabase.from("user_addresses").update({ is_default: false }).eq("user_id", userId)
    await supabase.from("user_addresses").update({ is_default: true }).eq("id", id)
    await fetchAddresses()
  }

  const labelIcon = (label: string) => {
    if (label === "Home") return <Home className="w-4 h-4" />
    if (label === "Work") return <Building className="w-4 h-4" />
    return <MapPin className="w-4 h-4" />
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-display">Addresses</h1>
        <button onClick={openAdd} className="luxury-button flex items-center gap-2 text-sm px-4 py-2">
          <Plus className="w-4 h-4" /> Add Address
        </button>
      </div>

      {loading ? (
        <div className="luxury-card p-12 flex items-center justify-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-luxury-gold-400" />
          <span className="text-muted-foreground">Loading addresses...</span>
        </div>
      ) : addresses.length === 0 ? (
        <div className="luxury-card p-12 text-center">
          <MapPin className="w-16 h-16 text-luxury-blue-800 mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">No addresses saved yet.</p>
          <button onClick={openAdd} className="luxury-button inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Your First Address
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div key={addr.id} className={cn(
              "luxury-card p-5 relative group transition-all",
              addr.is_default && "border-luxury-gold-500/40"
            )}>
              {/* Default badge */}
              {addr.is_default && (
                <span className="absolute top-3 right-3 luxury-badge text-[10px] flex items-center gap-1">
                  <Star className="w-3 h-3 fill-luxury-gold-400" /> Default
                </span>
              )}

              {/* Label */}
              <div className="flex items-center gap-2 text-luxury-gold-400 font-medium mb-3">
                {labelIcon(addr.label)}
                <span>{addr.label}</span>
              </div>

              {/* Info */}
              <p className="font-semibold text-foreground">{addr.full_name}</p>
              <p className="text-sm text-muted-foreground">{addr.phone}</p>
              <p className="text-sm text-muted-foreground mt-1">{addr.street}</p>
              <p className="text-sm text-muted-foreground">
                {[addr.city, addr.state, addr.zip].filter(Boolean).join(", ")}
              </p>
              <p className="text-sm text-muted-foreground">{addr.country}</p>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-luxury-blue-800/30">
                {!addr.is_default && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="text-xs text-muted-foreground hover:text-luxury-gold-400 transition-colors flex items-center gap-1"
                  >
                    <Star className="w-3 h-3" /> Set Default
                  </button>
                )}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    onClick={() => openEdit(addr)}
                    className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-blue-500/10 text-blue-400 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(addr.id)}
                    className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-red-500/10 text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="luxury-card w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30 sticky top-0 bg-luxury-blue-950/95 backdrop-blur z-10">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-luxury-gold-400" />
                  {editTarget ? "Edit Address" : "Add New Address"}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {/* Label */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Label</label>
                  <div className="flex gap-2">
                    {["Home", "Work", "Other"].map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, label: l }))}
                        className={cn(
                          "flex-1 py-2 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-1.5",
                          formData.label === l
                            ? "bg-luxury-gold-500/10 text-luxury-gold-400 border-luxury-gold-500/40"
                            : "border-luxury-blue-800/30 text-muted-foreground hover:border-luxury-gold-400/30"
                        )}
                      >
                        {l === "Home" && <Home className="w-3.5 h-3.5" />}
                        {l === "Work" && <Building className="w-3.5 h-3.5" />}
                        {l === "Other" && <MapPin className="w-3.5 h-3.5" />}
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Name + Phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Full Name *</label>
                    <input
                      type="text" placeholder="John Doe"
                      value={formData.full_name}
                      onChange={e => setFormData(p => ({ ...p, full_name: e.target.value }))}
                      className="luxury-input w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      type="tel" placeholder="+1 234 567 890"
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      className="luxury-input w-full"
                    />
                  </div>
                </div>

                {/* Street */}
                <div className="space-y-1">
                  <label className="text-sm font-medium">Street Address *</label>
                  <input
                    type="text" placeholder="123 Main St, Apt 4B"
                    value={formData.street}
                    onChange={e => setFormData(p => ({ ...p, street: e.target.value }))}
                    className="luxury-input w-full"
                  />
                </div>

                {/* City + State + Zip */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium">City *</label>
                    <input
                      type="text" placeholder="Dubai"
                      value={formData.city}
                      onChange={e => setFormData(p => ({ ...p, city: e.target.value }))}
                      className="luxury-input w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium">State</label>
                    <input
                      type="text" placeholder="Dubai"
                      value={formData.state}
                      onChange={e => setFormData(p => ({ ...p, state: e.target.value }))}
                      className="luxury-input w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium">ZIP</label>
                    <input
                      type="text" placeholder="00000"
                      value={formData.zip}
                      onChange={e => setFormData(p => ({ ...p, zip: e.target.value }))}
                      className="luxury-input w-full"
                    />
                  </div>
                </div>

                {/* Country */}
                <div className="space-y-1">
                  <label className="text-sm font-medium">Country</label>
                  <input
                    type="text" placeholder="UAE"
                    value={formData.country}
                    onChange={e => setFormData(p => ({ ...p, country: e.target.value }))}
                    className="luxury-input w-full"
                  />
                </div>

                {/* Default */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_default}
                    onChange={e => setFormData(p => ({ ...p, is_default: e.target.checked }))}
                    className="w-4 h-4 rounded accent-luxury-gold-400"
                  />
                  <span className="text-sm">Set as default address</span>
                </label>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-2 border-t border-luxury-blue-800/30">
                  <button onClick={() => setShowModal(false)} className="luxury-outline-button px-5">Cancel</button>
                  <button
                    onClick={handleSave}
                    disabled={saving || !formData.full_name || !formData.street || !formData.city}
                    className="luxury-button flex items-center gap-2 px-5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    {editTarget ? "Save Changes" : "Add Address"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRM MODAL */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="luxury-card w-full max-w-sm p-6 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                <Trash2 className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold">Delete Address?</h3>
              <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => setDeleteId(null)} className="luxury-outline-button px-5">Cancel</button>
                <button
                  onClick={() => handleDelete(deleteId)}
                  className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────
export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const { data: session, status } = useSession()
  const router = useRouter()

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-luxury-gold-500/30 border-t-luxury-gold-400 rounded-full animate-spin" />
      </div>
    )
  }

  if (!session) {
    router.push("/login")
    return null
  }

  const userInitials = session.user?.name
    ? session.user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U"

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="luxury-container py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="luxury-card p-4 sticky top-24">
              <div className="flex items-center gap-4 p-4 mb-4 border-b border-luxury-blue-800/30">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 flex items-center justify-center text-white font-bold">
                  {userInitials}
                </div>
                <div>
                  <p className="font-semibold">{session.user?.name || "User"}</p>
                  <p className="text-xs text-muted-foreground">{session.user?.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <button key={item.id} onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                      activeTab === item.id
                        ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                        : "text-muted-foreground hover:bg-luxury-blue-900/30 hover:text-foreground"
                    )}>
                    <item.icon className="w-5 h-5" />
                    {item.label}
                    <ChevronRight className={cn("w-4 h-4 ml-auto", activeTab === item.id ? "opacity-100" : "opacity-0")} />
                  </button>
                ))}
                <button onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all mt-4">
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold font-display mb-6">
                  Welcome back, <span className="luxury-gradient-text">{session.user?.name?.split(" ")[0]}</span>
                </h1>
                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { label: "Total Orders",    value: "—", icon: Package },
                    { label: "Saved Addresses", value: "—", icon: MapPin },
                  ].map((stat) => (
                    <div key={stat.label} className="luxury-card p-6">
                      <stat.icon className="w-8 h-8 text-luxury-gold-400 mb-3" />
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="luxury-card p-6">
                  <h2 className="font-semibold mb-4">Recent Orders</h2>
                  <p className="text-muted-foreground text-sm">
                    No orders yet.{" "}
                    <Link href="/shop" className="text-luxury-gold-400 hover:underline">Start shopping</Link>
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold font-display mb-6">My Orders</h1>
                <div className="luxury-card p-8 text-center">
                  <Package className="w-16 h-16 text-luxury-blue-800 mx-auto mb-4" />
                  <p className="text-muted-foreground">No orders yet.</p>
                  <Link href="/shop" className="luxury-button inline-flex items-center gap-2 mt-4">Start Shopping</Link>
                </div>
              </motion.div>
            )}

            {activeTab === "addresses" && (
              <AddressesSection userId={(session.user as any)?.id || session.user?.email || ""} />
            )}

            {activeTab === "settings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold font-display mb-6">Account Settings</h1>
                <div className="luxury-card p-6 space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Name</label>
                    <p className="font-medium">{session.user?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Email</label>
                    <p className="font-medium">{session.user?.email}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {!["overview", "orders", "addresses", "settings"].includes(activeTab) && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold font-display mb-6">
                  {sidebarItems.find((i) => i.id === activeTab)?.label}
                </h1>
                <div className="luxury-card p-8 text-center text-muted-foreground">
                  Coming soon
                </div>
              </motion.div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  )
}
