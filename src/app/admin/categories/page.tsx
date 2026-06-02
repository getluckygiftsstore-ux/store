"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, ChevronRight, Search, Plus, Edit3, Save, X,
  Trash2, AlertTriangle, Loader2, FolderOpen, Grid3X3,
  Home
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

export default function AdminCategoriesPage() {
  const pathname = usePathname()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    icon: "",
    color: "",
  })

  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoading(true)
        const res = await fetch("/api/categories")
        if (!res.ok) throw new Error("Failed to fetch categories")
        const data = await res.json()
        setCategories(data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  const filteredCategories = categories.filter(cat =>
    cat.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAdd = async () => {
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error("Failed to create")
      const newCat = await res.json()
      setCategories(prev => [...prev, newCat])
      setShowAddModal(false)
      setFormData({ name: "", slug: "", description: "", icon: "", color: "" })
    } catch (err) {
      alert("Error: " + err.message)
    }
  }

  const handleEdit = async () => {
    try {
      const res = await fetch("/api/categories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedCategory.id, ...formData }),
      })
      if (!res.ok) throw new Error("Failed to update")
      const updated = await res.json()
      setCategories(prev => prev.map(c => c.id === updated.id ? updated : c))
      setShowEditModal(false)
      setSelectedCategory(null)
    } catch (err) {
      alert("Error: " + err.message)
    }
  }

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/categories?id=${selectedCategory.id}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete")
      setCategories(prev => prev.filter(c => c.id !== selectedCategory.id))
      setShowDeleteModal(false)
      setSelectedCategory(null)
    } catch (err) {
      alert("Error: " + err.message)
    }
  }

  const openEdit = (cat) => {
    setSelectedCategory(cat)
    setFormData({
      name: cat.name || "",
      slug: cat.slug || "",
      description: cat.description || "",
      icon: cat.icon || "",
      color: cat.color || "",
    })
    setShowEditModal(true)
  }

  const openDelete = (cat) => {
    setSelectedCategory(cat)
    setShowDeleteModal(true)
  }

  const openAdd = () => {
    setFormData({ name: "", slug: "", description: "", icon: "", color: "" })
    setShowAddModal(true)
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
              <h1 className="text-3xl font-bold font-display mb-2">Categories</h1>
              <p className="text-muted-foreground">Manage product categories</p>
            </div>
            <button onClick={openAdd}
              className="luxury-button flex items-center gap-2 px-5">
              <Plus className="w-4 h-4" /> Add Category
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="luxury-input w-full pl-12"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
              <span className="ml-3 text-muted-foreground">Loading categories...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20 text-red-400">
              <AlertTriangle className="w-8 h-8 mr-3" />
              <span>Error: {error}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCategories.map((cat) => (
                  <motion.div 
                    key={cat.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="luxury-card p-5 group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        cat.color || "bg-luxury-gold-500/10"
                      )}>
                        {cat.icon ? (
                          <span className="text-2xl">{cat.icon}</span>
                        ) : (
                          <FolderOpen className="w-6 h-6 text-luxury-gold-400" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(cat)}
                          className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-blue-500/10 text-blue-400 transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDelete(cat)}
                          className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-red-500/10 text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg mb-1">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {cat.description || "No description"}
                    </p>

                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Package className="w-4 h-4" />
                        {cat.productCount || 0} products
                      </span>
                      <span className="text-muted-foreground">&#x2022;</span>
                      <span className="font-mono text-xs text-luxury-gold-400">/{cat.slug}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredCategories.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Grid3X3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No categories found</p>
                  <button onClick={openAdd} className="mt-3 text-luxury-gold-400 hover:underline">
                    Create your first category
                  </button>
                </div>
              )}
            </>
          )}

          {/* Add Modal */}
          <AnimatePresence>
            {showAddModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="luxury-card w-full max-w-md"
                >
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <Plus className="w-5 h-5 text-luxury-gold-400" />
                      Add Category
                    </h2>
                    <button onClick={() => setShowAddModal(false)}
                      className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <input 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="luxury-input w-full"
                        placeholder="e.g. Watches"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Slug</label>
                      <input 
                        value={formData.slug}
                        onChange={(e) => setFormData({...formData, slug: e.target.value})}
                        className="luxury-input w-full"
                        placeholder="e.g. watches"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description</label>
                      <textarea 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="luxury-input w-full min-h-[80px]"
                        placeholder="Category description..."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Icon (emoji)</label>
                        <input 
                          value={formData.icon}
                          onChange={(e) => setFormData({...formData, icon: e.target.value})}
                          className="luxury-input w-full"
                          placeholder="&#x231A;"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Color Class</label>
                        <input 
                          value={formData.color}
                          onChange={(e) => setFormData({...formData, color: e.target.value})}
                          className="luxury-input w-full"
                          placeholder="bg-blue-500/10"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => setShowAddModal(false)} className="luxury-outline-button px-6">
                        Cancel
                      </button>
                      <button onClick={handleAdd}
                        className="luxury-button flex items-center gap-2 px-6">
                        <Save className="w-4 h-4" /> Create
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Edit Modal */}
          <AnimatePresence>
            {showEditModal && selectedCategory && (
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
                      Edit Category
                    </h2>
                    <button onClick={() => setShowEditModal(false)}
                      className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <input 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="luxury-input w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Slug</label>
                      <input 
                        value={formData.slug}
                        onChange={(e) => setFormData({...formData, slug: e.target.value})}
                        className="luxury-input w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description</label>
                      <textarea 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="luxury-input w-full min-h-[80px]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Icon</label>
                        <input 
                          value={formData.icon}
                          onChange={(e) => setFormData({...formData, icon: e.target.value})}
                          className="luxury-input w-full"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Color</label>
                        <input 
                          value={formData.color}
                          onChange={(e) => setFormData({...formData, color: e.target.value})}
                          className="luxury-input w-full"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => setShowEditModal(false)} className="luxury-outline-button px-6">
                        Cancel
                      </button>
                      <button onClick={handleEdit}
                        className="luxury-button flex items-center gap-2 px-6 bg-blue-500 hover:bg-blue-600">
                        <Save className="w-4 h-4" /> Save Changes
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Delete Modal */}
          <AnimatePresence>
            {showDeleteModal && selectedCategory && (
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
                      <h3 className="text-xl font-semibold mb-2">Delete Category?</h3>
                      <p className="text-muted-foreground">
                        Are you sure you want to delete <span className="text-foreground font-medium">{selectedCategory.name}</span>?
                        This action cannot be undone.
                      </p>
                    </div>

                    <div className="flex gap-3 justify-center pt-2">
                      <button onClick={() => setShowDeleteModal(false)} className="luxury-outline-button px-6">
                        Cancel
                      </button>
                      <button onClick={handleDelete}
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