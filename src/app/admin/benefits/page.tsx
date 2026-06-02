"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Heart,
  Plus,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  X,
  Loader2,
  AlertCircle,
  DollarSign,
  Globe,
  Coffee,
  PartyPopper,
  Zap,
  Clock,
  GraduationCap,
  Shield,
  Star,
  Gift,
  Trophy,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  DollarSign,
  Heart,
  GraduationCap,
  Globe,
  Coffee,
  PartyPopper,
  Zap,
  Clock,
  Shield,
  Star,
  Gift,
  Trophy,
}

const availableIcons = [
  { name: "DollarSign", label: "Dollar" },
  { name: "Heart", label: "Heart" },
  { name: "GraduationCap", label: "Education" },
  { name: "Globe", label: "Globe" },
  { name: "Coffee", label: "Coffee" },
  { name: "PartyPopper", label: "Party" },
  { name: "Zap", label: "Zap" },
  { name: "Clock", label: "Clock" },
  { name: "Shield", label: "Shield" },
  { name: "Star", label: "Star" },
  { name: "Gift", label: "Gift" },
  { name: "Trophy", label: "Trophy" },
]

interface Benefit {
  id: string
  icon: string
  title: string
  description: string
  display_order: number
  is_active: boolean
  created_at: string
}

export default function AdminBenefitsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [benefits, setBenefits] = useState<Benefit[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingBenefit, setEditingBenefit] = useState<Benefit | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    icon: "Heart",
    title: "",
    description: "",
    display_order: 0,
    is_active: true,
  })

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/dashboard")
    }
  }, [session, status, router])

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      fetchBenefits()
    }
  }, [session, status])

  const fetchBenefits = async () => {
    try {
      const res = await fetch("/api/benefits?admin=true")
      const data = await res.json()
      setBenefits(data)
    } catch (error) {
      console.error("Failed to fetch benefits:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = editingBenefit ? `/api/benefits/${editingBenefit.id}` : "/api/benefits"
      const method = editingBenefit ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setShowModal(false)
        setEditingBenefit(null)
        resetForm()
        fetchBenefits()
      } else {
        const error = await res.json()
        alert(error.error || "Something went wrong")
      }
    } catch (error) {
      console.error("Failed to save benefit:", error)
      alert("Failed to save benefit")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/benefits/${id}`, { method: "DELETE" })
      if (res.ok) {
        setDeleteConfirm(null)
        fetchBenefits()
      }
    } catch (error) {
      console.error("Failed to delete benefit:", error)
    }
  }

  const handleEdit = (benefit: Benefit) => {
    setEditingBenefit(benefit)
    setFormData({
      icon: benefit.icon,
      title: benefit.title,
      description: benefit.description,
      display_order: benefit.display_order,
      is_active: benefit.is_active,
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      icon: "Heart",
      title: "",
      description: "",
      display_order: benefits.length,
      is_active: true,
    })
  }

  const toggleActive = async (benefit: Benefit) => {
    try {
      const res = await fetch(`/api/benefits/${benefit.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !benefit.is_active }),
      })
      if (res.ok) fetchBenefits()
    } catch (error) {
      console.error("Failed to toggle status:", error)
    }
  }

  const moveOrder = async (benefit: Benefit, direction: "up" | "down") => {
    const newOrder = direction === "up" ? benefit.display_order - 1 : benefit.display_order + 1
    if (newOrder < 0) return

    try {
      const res = await fetch(`/api/benefits/${benefit.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ display_order: newOrder }),
      })
      if (res.ok) fetchBenefits()
    } catch (error) {
      console.error("Failed to move:", error)
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-luxury-blue-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
      </div>
    )
  }

  if (status === "unauthenticated" || session?.user?.role !== "ADMIN") {
    return null
  }

  return (
    <div className="min-h-screen bg-luxury-blue-950">
      {/* Header */}
      <div className="border-b border-luxury-blue-800/30">
        <div className="luxury-container py-8">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-luxury-gold-300 transition-colors mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-luxury-gold-400" />
                </div>
                <h1 className="text-3xl font-bold luxury-gradient-text">Benefits Management</h1>
              </div>
              <p className="text-muted-foreground">Manage Why Work With Us section</p>
            </div>
            <button
              onClick={() => { setEditingBenefit(null); resetForm(); setShowModal(true); }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Benefit
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="luxury-container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Benefits", value: benefits.length, color: "text-luxury-gold-400" },
            { label: "Active", value: benefits.filter((b) => b.is_active).length, color: "text-emerald-400" },
            { label: "Inactive", value: benefits.filter((b) => !b.is_active).length, color: "text-red-400" },
          ].map((stat) => (
            <div key={stat.label} className="p-6 bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-2xl">
              <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon] || Heart
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-6 bg-luxury-blue-900/40 border rounded-2xl transition-all duration-300 group ${
                  benefit.is_active ? "border-luxury-blue-800/30" : "border-red-500/20 opacity-60"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-luxury-gold-400" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveOrder(benefit, "up")}
                      disabled={index === 0}
                      className="w-7 h-7 rounded-lg bg-luxury-blue-800/30 hover:bg-luxury-blue-800 flex items-center justify-center text-muted-foreground disabled:opacity-30 transition-all"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => moveOrder(benefit, "down")}
                      disabled={index === benefits.length - 1}
                      className="w-7 h-7 rounded-lg bg-luxury-blue-800/30 hover:bg-luxury-blue-800 flex items-center justify-center text-muted-foreground disabled:opacity-30 transition-all"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{benefit.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-luxury-blue-800/30">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Order: {benefit.display_order}</span>
                    <button
                      onClick={() => toggleActive(benefit)}
                      className={`px-2 py-1 text-xs font-medium rounded-full border transition-all ${
                        benefit.is_active
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : "bg-red-500/10 text-red-400 border-red-500/20"
                      }`}
                    >
                      {benefit.is_active ? "Active" : "Inactive"}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(benefit)}
                      className="w-8 h-8 rounded-lg bg-luxury-blue-800/50 hover:bg-luxury-gold-500/20 flex items-center justify-center text-muted-foreground hover:text-luxury-gold-400 transition-all"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(benefit.id)}
                      className="w-8 h-8 rounded-lg bg-luxury-blue-800/50 hover:bg-red-500/20 flex items-center justify-center text-muted-foreground hover:text-red-400 transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-luxury-blue-900 border border-luxury-blue-800/30 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-luxury-blue-900 border-b border-luxury-blue-800/30 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-foreground">
                  {editingBenefit ? "Edit Benefit" : "Add New Benefit"}
                </h2>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg hover:bg-luxury-blue-800/50 flex items-center justify-center text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Icon Selection */}
                <div>
                  <label className="block text-sm font-medium text-luxury-gold-300 mb-3">Icon</label>
                  <div className="grid grid-cols-6 gap-2">
                    {availableIcons.map((icon) => {
                      const IconComp = iconMap[icon.name] || Heart
                      return (
                        <button
                          key={icon.name}
                          type="button"
                          onClick={() => setFormData({ ...formData, icon: icon.name })}
                          className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                            formData.icon === icon.name
                              ? "bg-luxury-gold-500/20 border-luxury-gold-500/50 text-luxury-gold-400"
                              : "bg-luxury-blue-950 border-luxury-blue-800/30 text-muted-foreground hover:border-luxury-gold-500/30"
                          }`}
                          title={icon.label}
                        >
                          <IconComp className="w-5 h-5" />
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                    placeholder="e.g. Competitive Salary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50 resize-none"
                    placeholder="Describe the benefit..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Display Order</label>
                    <input
                      type="number"
                      min={0}
                      value={formData.display_order}
                      onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Status</label>
                    <select
                      value={formData.is_active ? "active" : "inactive"}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.value === "active" })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 bg-luxury-blue-800/50 hover:bg-luxury-blue-800 text-foreground font-medium rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all disabled:opacity-50"
                  >
                    {loading ? "Saving..." : editingBenefit ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-luxury-blue-900 border border-red-500/20 rounded-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Delete Benefit?</h3>
              </div>
              <p className="text-muted-foreground mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-6 py-3 bg-luxury-blue-800/50 hover:bg-luxury-blue-800 text-foreground font-medium rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-400 text-white font-semibold rounded-xl transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
