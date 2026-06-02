"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, ChevronRight, Save, Loader2, Mail, Phone, MapPin,
  HelpCircle, Home, Briefcase, Heart, CheckCircle2, AlertCircle, X,
  ArrowLeft
} from "lucide-react"
import { cn } from "@/lib/utils"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
)

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/jobs", icon: Briefcase, label: "Careers" },
  { href: "/admin/benefits", icon: Heart, label: "Benefits" },
  { href: "/admin/faq", icon: HelpCircle, label: "FAQ" },
  { href: "/admin/footercontacts", icon: Mail, label: "Footer Contacts" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

const Toast = ({ message, type, onClose }: { message: string; type: string; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    error: <AlertCircle className="w-5 h-5 text-red-400" />,
    info: <CheckCircle2 className="w-5 h-5 text-blue-400" />,
  }

  const colors = {
    success: "border-green-500/30 bg-green-500/10 text-green-400",
    error: "border-red-500/30 bg-red-500/10 text-red-400",
    info: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, x: "-50%" }}
      animate={{ opacity: 1, y: 0, x: "-50%" }}
      exit={{ opacity: 0, y: -50, x: "-50%" }}
      className={cn(
        "fixed top-24 left-1/2 z-[60] flex items-center gap-3 px-6 py-4 rounded-xl border shadow-2xl backdrop-blur-xl",
        colors[type as keyof typeof colors] || colors.info
      )}
    >
      {icons[type as keyof typeof icons] || icons.info}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export default function FooterContactsPage() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{message: string; type: string} | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  const [contacts, setContacts] = useState({
    contact_email: "support@luckystore.com",
    contact_phone: "+1 (800) 123-4567",
    contact_address: "Dubai, UAE",
  })

  useEffect(() => {
    loadContacts()
  }, [])

  const loadContacts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")

      if (error) throw error

      const loaded = {
        contact_email: data?.find((s: any) => s.key === "contact_email")?.value || "support@luckystore.com",
        contact_phone: data?.find((s: any) => s.key === "contact_phone")?.value || "+1 (800) 123-4567",
        contact_address: data?.find((s: any) => s.key === "contact_address")?.value || "Dubai, UAE",
      }
      setContacts(loaded)
    } catch (err: any) {
      console.error("Error loading:", err)
      showToast("Error loading: " + err.message, "error")
    } finally {
      setLoading(false)
    }
  }

  const showToast = (message: string, type: string = "info") => {
    setToast({ message, type })
  }

  const handleChange = (field: string, value: string) => {
    setContacts(prev => ({ ...prev, [field]: value }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Try to update each contact
      for (const [key, value] of Object.entries(contacts)) {
        const { error } = await supabase
          .from("site_settings")
          .upsert({ key, value }, { onConflict: "key" })

        if (error) {
          console.error(`Error saving ${key}:`, error)
          throw new Error(`${key}: ${error.message}`)
        }
      }

      setHasChanges(false)
      showToast("Saved successfully!", "success")
    } catch (err: any) {
      console.error("Save error:", err)
      showToast("Error: " + err.message, "error")
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    if (hasChanges && !window.confirm("Discard changes?")) return
    loadContacts()
    setHasChanges(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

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
              <h1 className="text-3xl font-bold font-display mb-2">Footer Contacts</h1>
              <p className="text-muted-foreground">Manage contact information displayed in the footer</p>
            </div>
            <div className="flex items-center gap-3">
              {hasChanges && (
                <span className="text-sm text-luxury-gold-400 flex items-center gap-1 animate-pulse">
                  <AlertCircle className="w-4 h-4" />
                  Unsaved changes
                </span>
              )}
              <button onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 transition-all text-sm">
                <ArrowLeft className="w-4 h-4" />
                Reset
              </button>
              <button onClick={handleSave} disabled={saving || !hasChanges}
                className={cn("luxury-button flex items-center gap-2 transition-all", (!hasChanges || saving) && "opacity-50 cursor-not-allowed")}>
                {saving ? (<><Loader2 className="w-5 h-5 animate-spin" />Saving...</>) : (<><Save className="w-5 h-5" />Save Changes</>)}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="luxury-card flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
              <span className="text-muted-foreground">Loading...</span>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <div className="luxury-card p-8">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-luxury-gold-400" />
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-luxury-gold-400" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contacts.contact_email}
                      onChange={(e) => handleChange("contact_email", e.target.value)}
                      className="luxury-input w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-luxury-gold-400" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={contacts.contact_phone}
                      onChange={(e) => handleChange("contact_phone", e.target.value)}
                      className="luxury-input w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-luxury-gold-400" />
                      Address
                    </label>
                    <input
                      type="text"
                      value={contacts.contact_address}
                      onChange={(e) => handleChange("contact_address", e.target.value)}
                      className="luxury-input w-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}
