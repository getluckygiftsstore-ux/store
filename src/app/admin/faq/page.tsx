"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Plus, Search, Edit, Trash2, Crown, LogOut, ChevronRight,
  HelpCircle, X, AlertTriangle, Loader2, ChevronDown, Home
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/faqs", icon: HelpCircle, label: "FAQs" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

type FAQ = {
  id: string
  category: string
  question: string
  answer: string
  sort_order: number
  created_at: string
}

export default function AdminFAQsPage() {
  const pathname = usePathname()
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedFAQ, setSelectedFAQ] = useState<FAQ | null>(null)

  const [formData, setFormData] = useState({
    category: "",
    question: "",
    answer: "",
    sort_order: "0",
  })
  const [editFormData, setEditFormData] = useState({
    category: "",
    question: "",
    answer: "",
    sort_order: "0",
  })

  // ====== FETCH FAQS ======
  useEffect(() => {
    const fetchFAQs = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/faqs")
        if (!res.ok) throw new Error("Failed to fetch FAQs")
        const data = await res.json()
        setFaqs(data || [])
      } catch (err: any) {
        console.error("Error fetching FAQs:", err)
        alert("Error loading FAQs: " + err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchFAQs()
  }, [])

  // ====== FILTERED FAQS ======
  const filteredFAQs = faqs.filter((faq) => {
    if (searchQuery && !faq.question.toLowerCase().includes(searchQuery.toLowerCase()) && !faq.answer.toLowerCase().includes(searchQuery.toLowerCase())) return false
    if (selectedCategory !== "all" && faq.category !== selectedCategory) return false
    return true
  })

  // Get unique categories
  const categories = [...new Set(faqs.map(f => f.category))]

  // ====== ADD FAQ ======
  const handleAddFAQ = async () => {
    const newFAQ = {
      category: formData.category,
      question: formData.question,
      answer: formData.answer,
      sort_order: Number(formData.sort_order) || 0,
    }
    try {
      const res = await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFAQ),
      })
      if (!res.ok) throw new Error("Failed to add FAQ")
      const data = await res.json()
      setFaqs(prev => [...prev, data])
      resetForm()
      setShowAddModal(false)
    } catch (err: any) {
      alert("Error adding FAQ: " + err.message)
    }
  }

  // ====== EDIT FAQ ======
  const openEditModal = (faq: FAQ) => {
    setSelectedFAQ(faq)
    setEditFormData({
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
      sort_order: faq.sort_order.toString(),
    })
    setShowEditModal(true)
  }

  const handleEditFAQ = async () => {
    if (!selectedFAQ) return
    const updates = {
      category: editFormData.category,
      question: editFormData.question,
      answer: editFormData.answer,
      sort_order: Number(editFormData.sort_order) || 0,
    }
    try {
      const res = await fetch("/api/faqs/" + selectedFAQ.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })
      if (!res.ok) throw new Error("Failed to update FAQ")
      setFaqs(prev => prev.map(f => f.id === selectedFAQ.id ? { ...f, ...updates } : f))
      setShowEditModal(false)
      setSelectedFAQ(null)
    } catch (err: any) {
      alert("Error: " + err.message)
    }
  }

  // ====== DELETE FAQ ======
  const openDeleteModal = (faq: FAQ) => { setSelectedFAQ(faq); setShowDeleteModal(true) }

  const handleDeleteFAQ = async () => {
    if (!selectedFAQ) return
    try {
      const res = await fetch("/api/faqs/" + selectedFAQ.id, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete FAQ")
      setFaqs(prev => prev.filter(f => f.id !== selectedFAQ.id))
      setShowDeleteModal(false)
      setSelectedFAQ(null)
    } catch (err: any) {
      alert("Error: " + err.message)
    }
  }

  const resetForm = () => {
    setFormData({ category: "", question: "", answer: "", sort_order: "0" })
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
              <h1 className="text-3xl font-bold font-display mb-2">FAQs</h1>
              <p className="text-muted-foreground">Manage frequently asked questions</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="luxury-button flex items-center gap-2">
              <Plus className="w-5 h-5" /> Add FAQ
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
              <input type="text" placeholder="Search FAQs..." value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="luxury-input w-full pl-12" />
            </div>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="luxury-input w-full md:w-48">
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="luxury-card flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
              <span className="text-muted-foreground">Loading FAQs...</span>
            </div>
          ) : (
            <div className="luxury-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="luxury-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Question</th>
                      <th>Answer</th>
                      <th>Order</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFAQs.map((faq) => (
                      <tr key={faq.id}>
                        <td><span className="text-sm font-medium">{faq.category}</span></td>
                        <td><p className="text-sm max-w-xs truncate">{faq.question}</p></td>
                        <td><p className="text-sm max-w-xs truncate text-muted-foreground">{faq.answer}</p></td>
                        <td><span className="text-sm">{faq.sort_order}</span></td>
                        <td>
                          <div className="flex items-center gap-2">
                            <button onClick={() => openEditModal(faq)} className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-blue-500/10 text-blue-400 transition-colors"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => openDeleteModal(faq)} className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-red-500/10 text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredFAQs.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No FAQs found</p>
                </div>
              )}
            </div>
          )}

          {/* ADD MODAL */}
          <AnimatePresence>
            {showAddModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="luxury-card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30 sticky top-0 bg-luxury-blue-950/95 backdrop-blur z-10">
                    <h2 className="text-xl font-semibold flex items-center gap-2"><Plus className="w-5 h-5 text-luxury-gold-400" /> Add New FAQ</h2>
                    <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category *</label>
                        <input type="text" placeholder="e.g. Orders & Shipping" value={formData.category} onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))} className="luxury-input w-full" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Sort Order</label>
                        <input type="number" placeholder="0" value={formData.sort_order} onChange={(e) => setFormData(prev => ({ ...prev, sort_order: e.target.value }))} className="luxury-input w-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Question *</label>
                      <input type="text" placeholder="Enter the question..." value={formData.question} onChange={(e) => setFormData(prev => ({ ...prev, question: e.target.value }))} className="luxury-input w-full" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Answer *</label>
                      <textarea rows={4} placeholder="Enter the answer..." value={formData.answer} onChange={(e) => setFormData(prev => ({ ...prev, answer: e.target.value }))} className="luxury-input w-full resize-none" />
                    </div>
                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => { setShowAddModal(false); resetForm(); }} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleAddFAQ} disabled={!formData.category || !formData.question || !formData.answer} className="luxury-button flex items-center gap-2 px-6 disabled:opacity-50 disabled:cursor-not-allowed"><Plus className="w-5 h-5" /> Add FAQ</button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* EDIT MODAL */}
          <AnimatePresence>
            {showEditModal && selectedFAQ && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="luxury-card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30 sticky top-0 bg-luxury-blue-950/95 backdrop-blur z-10">
                    <h2 className="text-xl font-semibold flex items-center gap-2"><Edit className="w-5 h-5 text-blue-400" /> Edit FAQ</h2>
                    <button onClick={() => setShowEditModal(false)} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category *</label>
                        <input type="text" value={editFormData.category} onChange={(e) => setEditFormData(prev => ({ ...prev, category: e.target.value }))} className="luxury-input w-full" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Sort Order</label>
                        <input type="number" value={editFormData.sort_order} onChange={(e) => setEditFormData(prev => ({ ...prev, sort_order: e.target.value }))} className="luxury-input w-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Question *</label>
                      <input type="text" value={editFormData.question} onChange={(e) => setEditFormData(prev => ({ ...prev, question: e.target.value }))} className="luxury-input w-full" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Answer *</label>
                      <textarea rows={4} value={editFormData.answer} onChange={(e) => setEditFormData(prev => ({ ...prev, answer: e.target.value }))} className="luxury-input w-full resize-none" />
                    </div>
                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => setShowEditModal(false)} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleEditFAQ} className="luxury-button flex items-center gap-2 px-6 bg-blue-500 hover:bg-blue-600"><Edit className="w-5 h-5" /> Save Changes</button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* DELETE MODAL */}
          <AnimatePresence>
            {showDeleteModal && selectedFAQ && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="luxury-card w-full max-w-md">
                  <div className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto"><AlertTriangle className="w-8 h-8 text-red-400" /></div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Delete FAQ?</h3>
                      <p className="text-muted-foreground">Are you sure you want to delete <span className="text-foreground font-medium">{selectedFAQ.question}</span>? This action cannot be undone.</p>
                    </div>
                    <div className="flex gap-3 justify-center pt-2">
                      <button onClick={() => setShowDeleteModal(false)} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleDeleteFAQ} className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors flex items-center gap-2"><Trash2 className="w-4 h-4" /> Delete</button>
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
