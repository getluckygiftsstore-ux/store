"use client"

import { useState, useRef, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Plus, Search, Edit, Trash2, Crown, LogOut, ChevronRight,
  Star, Eye, X, ImagePlus, AlertTriangle, ChevronDown,
  ArrowUpDown, ArrowUp, ArrowDown, Download, FileSpreadsheet,
  ChevronLeft, ChevronFirst, ChevronLast, Home, Loader2, Truck
} from "lucide-react"
import { cn } from "@/lib/utils"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

export default function AdminProductsPage() {
  const pathname = usePathname()
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // ====== CATEGORIES FROM SUPABASE (DYNAMIC) ======
  const [categories, setCategories] = useState([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)

  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [previewImages, setPreviewImages] = useState([])
  const [editPreviewImages, setEditPreviewImages] = useState([])
  const fileInputRef = useRef(null)
  const editFileInputRef = useRef(null)

  // ====== FETCH CATEGORIES FROM SUPABASE ======
  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true)
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true })

      if (error) {
        console.error("Error fetching categories:", error)
      } else {
        setCategories(data || [])
      }
      setCategoriesLoading(false)
    }
    fetchCategories()
  }, [])

  // ====== FETCH FROM SUPABASE ======
  useEffect(() => {
    const fetchProducts = async () => {
      setLoadingProducts(true)
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching products:", error)
        alert("Error loading products: " + error.message)
      } else {
        const mapped = (data || []).map(p => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          comparePrice: p.original_price || 0,
          stock: p.stock || 0,
          category: p.category || "",
          subcategory: p.category || "",
          rating: p.rating || 0,
          reviewCount: p.reviews_count || 0,
          isFeatured: p.is_featured || false,
          isNew: p.is_new || false,
          isBestseller: p.badge === "BESTSELLER" || p.badge === "Bestseller",
          status: "active",
          images: p.images || [],
          createdAt: p.created_at ? new Date(p.created_at).toISOString().split("T")[0] : "",
          shippingType: p.shipping_type || "free",
          shippingPrice: p.shipping_price || 0,
        }))
        setProducts(mapped)
      }
      setLoadingProducts(false)
    }
    fetchProducts()
  }, [])

  // ====== SORTING ======
  const handleSort = (key) => {
    let direction = "asc"
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc"
    setSortConfig({ key, direction })
    setCurrentPage(1)
  }

  const sortedProducts = useMemo(() => {
    let sorted = [...products]
    sorted = sorted.filter(p => {
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false
      return true
    })
    if (sortConfig.key) {
      sorted.sort((a, b) => {
        let aVal = a[sortConfig.key]
        let bVal = b[sortConfig.key]
        if (typeof aVal === "string") { aVal = aVal.toLowerCase(); bVal = bVal.toLowerCase() }
        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1
        return 0
      })
    }
    return sorted
  }, [products, searchQuery, selectedCategory, sortConfig])

  // ====== PAGINATION ======
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProducts = sortedProducts.slice(startIndex, endIndex)

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i)
        pages.push("..."); pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1); pages.push("...")
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i)
      } else {
        pages.push(1); pages.push("...")
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i)
        pages.push("..."); pages.push(totalPages)
      }
    }
    return pages
  }

  // ====== EXPORT CSV ======
  const exportToCSV = () => {
    const headers = ["ID","Name","Slug","Price","Compare Price","Stock","Category","Rating","Reviews","Featured","New","Bestseller","Shipping","Shipping Price","Status","Created"]
    const rows = sortedProducts.map(p => [p.id,p.name,p.slug,p.price,p.comparePrice,p.stock,p.category,p.rating,p.reviewCount,p.isFeatured?"Yes":"No",p.isNew?"Yes":"No",p.isBestseller?"Yes":"No",p.shippingType,p.shippingPrice,p.status,p.createdAt])
    const csvContent = [headers.join(","), ...rows.map(row => row.map(cell => `"${cell}"`).join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `products_${new Date().toISOString().split("T")[0]}.csv`
    link.click()
  }

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground/50" />
    return sortConfig.direction === "asc"
      ? <ArrowUp className="w-3.5 h-3.5 text-luxury-gold-400" />
      : <ArrowDown className="w-3.5 h-3.5 text-luxury-gold-400" />
  }

  // ====== IMAGE HANDLING ======
  const [uploadingImages, setUploadingImages] = useState(false)

  const handleImageUpload = async (e, isEdit = false) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploadingImages(true)
    try {
      const urls = await Promise.all(
        files.map(async (file) => {
          const ext = file.name.split(".").pop()
          const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
          const filePath = `products/${fileName}`
          const { error } = await supabase.storage
            .from("products")
            .upload(filePath, file, { upsert: false })
          if (error) throw new Error(error.message)
          const { data } = supabase.storage.from("products").getPublicUrl(filePath)
          return data.publicUrl
        })
      )
      if (isEdit) setEditPreviewImages(prev => [...prev, ...urls])
      else setPreviewImages(prev => [...prev, ...urls])
    } catch (err) {
      alert("Error uploading image: " + err.message)
    } finally {
      setUploadingImages(false)
    }
  }

  const removeImage = (index, isEdit = false) => {
    if (isEdit) setEditPreviewImages(prev => prev.filter((_, i) => i !== index))
    else setPreviewImages(prev => prev.filter((_, i) => i !== index))
  }

  // ====== FORM STATE ======
  const [formData, setFormData] = useState({
    name: "", slug: "", description: "", price: "", comparePrice: "",
    stock: "", category: "", subcategory: "",
    isFeatured: false, isNew: false, isBestseller: false,
    shippingType: "free", shippingPrice: "",
  })
  const [editFormData, setEditFormData] = useState({
    name: "", slug: "", description: "", price: "", comparePrice: "",
    stock: "", category: "", subcategory: "",
    isFeatured: false, isNew: false, isBestseller: false,
    shippingType: "free", shippingPrice: "",
  })

  // ====== ADD PRODUCT ======
  const handleAddProduct = async () => {
    const slug = formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-")
    const newProduct = {
      name: formData.name, slug,
      description: formData.description || "",
      price: Number(formData.price) || 0,
      original_price: Number(formData.comparePrice) || 0,
      stock: Number(formData.stock) || 0,
      category: formData.category || (categories[0]?.name || "LuckyCash"),
      images: previewImages.length > 0 ? previewImages : [],
      rating: 0, reviews_count: 0,
      is_featured: formData.isFeatured,
      is_new: formData.isNew,
      badge: formData.isBestseller ? "BESTSELLER" : formData.isNew ? "NEW" : null,
      shipping_type: formData.shippingType,
      shipping_price: formData.shippingType === "paid" ? Number(formData.shippingPrice) || 0 : 0,
    }
    const { data, error } = await supabase.from("products").insert([newProduct]).select().single()
    if (error) { alert("Error adding product: " + error.message); return }
    const localProduct = {
      id: data.id, name: data.name, slug: data.slug,
      price: data.price, comparePrice: data.original_price,
      stock: data.stock, category: data.category,
      subcategory: formData.subcategory || "",
      rating: 0, reviewCount: 0,
      isFeatured: data.is_featured, isNew: data.is_new,
      isBestseller: data.badge === "BESTSELLER",
      status: "active", images: data.images || [],
      createdAt: new Date().toISOString().split("T")[0],
      shippingType: data.shipping_type || "free",
      shippingPrice: data.shipping_price || 0,
    }
    setProducts(prev => [localProduct, ...prev])
    resetForm()
    setShowAddModal(false)
    setCurrentPage(1)
  }

  // ====== EDIT PRODUCT ======
  const openEditModal = (product) => {
    setSelectedProduct(product)
    setEditFormData({
      name: product.name, slug: product.slug, description: "",
      price: product.price.toString(), comparePrice: product.comparePrice.toString(),
      stock: product.stock.toString(), category: product.category,
      subcategory: product.subcategory, isFeatured: product.isFeatured,
      isNew: product.isNew, isBestseller: product.isBestseller,
      shippingType: product.shippingType || "free",
      shippingPrice: product.shippingPrice ? product.shippingPrice.toString() : "",
    })
    setEditPreviewImages(product.images || [])
    setShowEditModal(true)
  }

  const handleEditProduct = async () => {
    const updates = {
      name: editFormData.name, slug: editFormData.slug,
      price: Number(editFormData.price),
      original_price: Number(editFormData.comparePrice),
      stock: Number(editFormData.stock),
      category: editFormData.category,
      is_featured: editFormData.isFeatured,
      is_new: editFormData.isNew,
      badge: editFormData.isBestseller ? "BESTSELLER" : editFormData.isNew ? "NEW" : null,
      images: editPreviewImages.length > 0 ? editPreviewImages : undefined,
      shipping_type: editFormData.shippingType,
      shipping_price: editFormData.shippingType === "paid" ? Number(editFormData.shippingPrice) || 0 : 0,
    }
    const { error } = await supabase.from("products").update(updates).eq("id", selectedProduct.id)
    if (error) { alert("Error: " + error.message); return }
    setProducts(prev => prev.map(p =>
      p.id === selectedProduct.id
        ? {
            ...p,
            name: editFormData.name, slug: editFormData.slug,
            price: Number(editFormData.price), comparePrice: Number(editFormData.comparePrice),
            stock: Number(editFormData.stock), category: editFormData.category,
            subcategory: editFormData.subcategory,
            isFeatured: editFormData.isFeatured, isNew: editFormData.isNew, isBestseller: editFormData.isBestseller,
            images: editPreviewImages.length > 0 ? editPreviewImages : p.images,
            shippingType: editFormData.shippingType,
            shippingPrice: editFormData.shippingType === "paid" ? Number(editFormData.shippingPrice) || 0 : 0,
          }
        : p
    ))
    setShowEditModal(false)
    setSelectedProduct(null)
    setEditPreviewImages([])
  }

  // ====== DELETE PRODUCT ======
  const openDeleteModal = (product) => { setSelectedProduct(product); setShowDeleteModal(true) }

  const handleDeleteProduct = async () => {
    const { error } = await supabase.from("products").delete().eq("id", selectedProduct.id)
    if (error) { alert("Error: " + error.message); return }
    setProducts(prev => prev.filter(p => p.id !== selectedProduct.id))
    setShowDeleteModal(false)
    setSelectedProduct(null)
    const newTotalPages = Math.ceil((products.length - 1) / itemsPerPage)
    if (currentPage > newTotalPages) setCurrentPage(Math.max(1, newTotalPages))
  }

  const openViewModal = (product) => { setSelectedProduct(product); setShowViewModal(true) }

  const resetForm = () => {
    setFormData({
      name: "", slug: "", description: "", price: "", comparePrice: "",
      stock: "", category: "", subcategory: "",
      isFeatured: false, isNew: false, isBestseller: false,
      shippingType: "free", shippingPrice: "",
    })
    setPreviewImages([])
  }

  // ====== SHIPPING FIELD COMPONENT ======
  const ShippingField = ({ data, setData }) => (
    <div className="space-y-3">
      <label className="text-sm font-medium flex items-center gap-2">
        <Truck className="w-4 h-4 text-luxury-gold-400" /> Shipping
      </label>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setData(prev => ({ ...prev, shippingType: "free", shippingPrice: "" }))}
          className={cn(
            "flex-1 py-2.5 px-4 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2",
            data.shippingType === "free"
              ? "bg-green-500/10 text-green-400 border-green-500/40"
              : "border-luxury-blue-800/30 text-muted-foreground hover:border-luxury-gold-400/30"
          )}
        >
          <Truck className="w-4 h-4" /> Free Shipping
        </button>
        <button
          type="button"
          onClick={() => setData(prev => ({ ...prev, shippingType: "paid" }))}
          className={cn(
            "flex-1 py-2.5 px-4 rounded-lg border text-sm font-medium transition-all flex items-center justify-center gap-2",
            data.shippingType === "paid"
              ? "bg-luxury-gold-500/10 text-luxury-gold-400 border-luxury-gold-500/40"
              : "border-luxury-blue-800/30 text-muted-foreground hover:border-luxury-gold-400/30"
          )}
        >
          $ Paid Shipping
        </button>
      </div>
      {data.shippingType === "paid" && (
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Shipping Price ($)</label>
          <input
            type="number"
            placeholder="e.g. 9.99"
            value={data.shippingPrice}
            onChange={(e) => setData(prev => ({ ...prev, shippingPrice: e.target.value }))}
            className="luxury-input w-full"
            min="0"
            step="0.01"
          />
        </div>
      )}
    </div>
  )

  const ImageUploadSection = ({ images, onUpload, onRemove, fileInputRef, isEdit = false }) => (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">Product Images</label>
      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-luxury-blue-800/30 group">
              <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />
              <button onClick={() => onRemove(idx, isEdit)} className="absolute top-1 right-1 p-1 rounded-full bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => fileInputRef.current?.click()} disabled={uploadingImages} className="flex items-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-luxury-blue-800/30 hover:border-luxury-gold-400/50 hover:bg-luxury-gold-500/5 transition-all text-muted-foreground hover:text-luxury-gold-400 w-full justify-center disabled:opacity-50">
        {uploadingImages ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImagePlus className="w-5 h-5" />}
        <span className="text-sm">{uploadingImages ? "Uploading..." : "Click to upload images"}</span>
      </button>
      <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, isEdit)} />
    </div>
  )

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
              <h1 className="text-3xl font-bold font-display mb-2">Products</h1>
              <p className="text-muted-foreground">Manage your product catalog</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={exportToCSV} className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 transition-all text-sm">
                <FileSpreadsheet className="w-4 h-4" /> Export CSV
              </button>
              <button onClick={() => setShowAddModal(true)} className="luxury-button flex items-center gap-2">
                <Plus className="w-5 h-5" /> Add Product
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
              <input type="text" placeholder="Search products..." value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                className="luxury-input w-full pl-12" />
            </div>
            <select value={selectedCategory} onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1) }} className="luxury-input w-full md:w-48">
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              Showing <span className="text-foreground font-medium">{sortedProducts.length === 0 ? 0 : startIndex + 1}-{Math.min(endIndex, sortedProducts.length)}</span> of <span className="text-foreground font-medium">{sortedProducts.length}</span> products
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Show:</span>
              <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1) }} className="luxury-input py-1 px-2 text-sm w-20">
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          {/* Products Table */}
          {loadingProducts ? (
            <div className="luxury-card flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
              <span className="text-muted-foreground">Loading products...</span>
            </div>
          ) : (
          <div className="luxury-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="luxury-table">
                <thead>
                  <tr>
                    <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("name")}>
                      <div className="flex items-center gap-1.5">Product <SortIcon columnKey="name" /></div>
                    </th>
                    <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("category")}>
                      <div className="flex items-center gap-1.5">Category <SortIcon columnKey="category" /></div>
                    </th>
                    <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("price")}>
                      <div className="flex items-center gap-1.5">Price <SortIcon columnKey="price" /></div>
                    </th>
                    <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("stock")}>
                      <div className="flex items-center gap-1.5">Stock <SortIcon columnKey="stock" /></div>
                    </th>
                    <th>Shipping</th>
                    <th className="cursor-pointer hover:bg-luxury-blue-900/30 transition-colors" onClick={() => handleSort("rating")}>
                      <div className="flex items-center gap-1.5">Rating <SortIcon columnKey="rating" /></div>
                    </th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-luxury-blue-900/50 flex-shrink-0">
                            {product.images && product.images[0] ? (
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <ImagePlus className="w-5 h-5 text-luxury-gold-400" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="text-sm">{product.category}</span>
                        <p className="text-xs text-muted-foreground">{product.subcategory}</p>
                      </td>
                      <td>
                        <div className="flex flex-col">
                          <span className="font-semibold text-luxury-gold-400">${product.price.toLocaleString()}</span>
                          {product.comparePrice > 0 && (
                            <span className="text-xs text-muted-foreground line-through">${product.comparePrice.toLocaleString()}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", product.stock <= 5 ? "bg-red-500/10 text-red-400" : "bg-green-500/10 text-green-400")}>
                          {product.stock} units
                        </span>
                      </td>
                      {/* Shipping column */}
                      <td>
                        {product.shippingType === "free" ? (
                          <span className="flex items-center gap-1 text-xs font-medium text-green-400">
                            <Truck className="w-3.5 h-3.5" /> Free
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs font-medium text-luxury-gold-400">
                            <Truck className="w-3.5 h-3.5" /> ${product.shippingPrice}
                          </span>
                        )}
                      </td>
                      <td>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-luxury-gold-400 fill-luxury-gold-400" />
                          <span className="text-sm">{product.rating}</span>
                          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          {product.isFeatured && <span className="luxury-badge text-[10px]">Featured</span>}
                          {product.isNew && <span className="luxury-badge text-[10px] bg-blue-500/10 text-blue-400 border-blue-500/20">New</span>}
                          {product.isBestseller && <span className="luxury-badge text-[10px] bg-green-500/10 text-green-400 border-green-500/20">Bestseller</span>}
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button onClick={() => openViewModal(product)} className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-luxury-gold-500/10 text-luxury-gold-400 transition-colors"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => openEditModal(product)} className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-blue-500/10 text-blue-400 transition-colors"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => openDeleteModal(product)} className="p-2 rounded-lg bg-luxury-blue-900/50 hover:bg-red-500/10 text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {currentProducts.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No products found</p>
              </div>
            )}
          </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Page <span className="text-foreground font-medium">{currentPage}</span> of <span className="text-foreground font-medium">{totalPages}</span>
              </p>
              <div className="flex items-center gap-1.5">
                <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronFirst className="w-4 h-4" /></button>
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronLeft className="w-4 h-4" /></button>
                {getPageNumbers().map((page, idx) => (
                  page === "..." ? (
                    <span key={idx} className="px-2 text-muted-foreground">...</span>
                  ) : (
                    <button key={idx} onClick={() => setCurrentPage(page)}
                      className={cn("w-9 h-9 rounded-lg text-sm font-medium transition-all",
                        currentPage === page ? "bg-luxury-gold-500/20 text-luxury-gold-400 border border-luxury-gold-500/30" : "border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30"
                      )}>{page}</button>
                  )
                ))}
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronRight className="w-4 h-4" /></button>
                <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} className="p-2 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronLast className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {/* ADD MODAL */}
          <AnimatePresence>
            {showAddModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="luxury-card w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30 sticky top-0 bg-luxury-blue-950/95 backdrop-blur z-10">
                    <h2 className="text-xl font-semibold flex items-center gap-2"><Plus className="w-5 h-5 text-luxury-gold-400" /> Add New Product</h2>
                    <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-6 space-y-6">
                    <ImageUploadSection images={previewImages} onUpload={handleImageUpload} onRemove={removeImage} fileInputRef={fileInputRef} />
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Product Name *</label>
                        <input type="text" placeholder="e.g. Rolex Submariner" value={formData.name} onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} className="luxury-input w-full" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Slug</label>
                        <input type="text" placeholder="auto-generated-if-empty" value={formData.slug} onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))} className="luxury-input w-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description</label>
                      <textarea placeholder="Product description..." rows={3} value={formData.description} onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))} className="luxury-input w-full resize-none" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">Price *</label><input type="number" placeholder="0.00" value={formData.price} onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))} className="luxury-input w-full" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Compare Price</label><input type="number" placeholder="0.00" value={formData.comparePrice} onChange={(e) => setFormData(prev => ({ ...prev, comparePrice: e.target.value }))} className="luxury-input w-full" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Stock *</label><input type="number" placeholder="0" value={formData.stock} onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))} className="luxury-input w-full" /></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <select value={formData.category} onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))} className="luxury-input w-full">
                          <option value="">Select Category</option>
                          {categoriesLoading ? (
                            <option value="" disabled>Loading categories...</option>
                          ) : categories.length === 0 ? (
                            <option value="" disabled>No categories found</option>
                          ) : (
                            categories.map((cat) => (
                              <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))
                          )}
                        </select>
                      </div>
                      <div className="space-y-2"><label className="text-sm font-medium">Subcategory</label><input type="text" placeholder="e.g. Rolex, Tech..." value={formData.subcategory} onChange={(e) => setFormData(prev => ({ ...prev, subcategory: e.target.value }))} className="luxury-input w-full" /></div>
                    </div>

                    {/* SHIPPING FIELD */}
                    <ShippingField data={formData} setData={setFormData} />

                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.isFeatured} onChange={(e) => setFormData(prev => ({ ...prev, isFeatured: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">Featured</span></label>
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.isNew} onChange={(e) => setFormData(prev => ({ ...prev, isNew: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">New Arrival</span></label>
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.isBestseller} onChange={(e) => setFormData(prev => ({ ...prev, isBestseller: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">Bestseller</span></label>
                    </div>
                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => { setShowAddModal(false); resetForm(); }} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleAddProduct} disabled={!formData.name || !formData.price} className="luxury-button flex items-center gap-2 px-6 disabled:opacity-50 disabled:cursor-not-allowed"><Plus className="w-5 h-5" /> Add Product</button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* EDIT MODAL */}
          <AnimatePresence>
            {showEditModal && selectedProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="luxury-card w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30 sticky top-0 bg-luxury-blue-950/95 backdrop-blur z-10">
                    <h2 className="text-xl font-semibold flex items-center gap-2"><Edit className="w-5 h-5 text-blue-400" /> Edit Product</h2>
                    <button onClick={() => setShowEditModal(false)} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-6 space-y-6">
                    <ImageUploadSection images={editPreviewImages} onUpload={handleImageUpload} onRemove={removeImage} fileInputRef={editFileInputRef} isEdit={true} />
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">Product Name *</label><input type="text" value={editFormData.name} onChange={(e) => setEditFormData(prev => ({ ...prev, name: e.target.value }))} className="luxury-input w-full" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Slug</label><input type="text" value={editFormData.slug} onChange={(e) => setEditFormData(prev => ({ ...prev, slug: e.target.value }))} className="luxury-input w-full" /></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">Price *</label><input type="number" value={editFormData.price} onChange={(e) => setEditFormData(prev => ({ ...prev, price: e.target.value }))} className="luxury-input w-full" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Compare Price</label><input type="number" value={editFormData.comparePrice} onChange={(e) => setEditFormData(prev => ({ ...prev, comparePrice: e.target.value }))} className="luxury-input w-full" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Stock *</label><input type="number" value={editFormData.stock} onChange={(e) => setEditFormData(prev => ({ ...prev, stock: e.target.value }))} className="luxury-input w-full" /></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <select value={editFormData.category} onChange={(e) => setEditFormData(prev => ({ ...prev, category: e.target.value }))} className="luxury-input w-full">
                          {categoriesLoading ? (
                            <option value="" disabled>Loading categories...</option>
                          ) : categories.length === 0 ? (
                            <option value="" disabled>No categories found</option>
                          ) : (
                            categories.map((cat) => (
                              <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))
                          )}
                        </select>
                      </div>
                      <div className="space-y-2"><label className="text-sm font-medium">Subcategory</label><input type="text" value={editFormData.subcategory} onChange={(e) => setEditFormData(prev => ({ ...prev, subcategory: e.target.value }))} className="luxury-input w-full" /></div>
                    </div>

                    {/* SHIPPING FIELD */}
                    <ShippingField data={editFormData} setData={setEditFormData} />

                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editFormData.isFeatured} onChange={(e) => setEditFormData(prev => ({ ...prev, isFeatured: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">Featured</span></label>
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editFormData.isNew} onChange={(e) => setEditFormData(prev => ({ ...prev, isNew: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">New Arrival</span></label>
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={editFormData.isBestseller} onChange={(e) => setEditFormData(prev => ({ ...prev, isBestseller: e.target.checked }))} className="w-4 h-4 rounded accent-luxury-gold-400" /><span className="text-sm">Bestseller</span></label>
                    </div>
                    <div className="flex justify-end gap-4 pt-4 border-t border-luxury-blue-800/30">
                      <button onClick={() => setShowEditModal(false)} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleEditProduct} className="luxury-button flex items-center gap-2 px-6 bg-blue-500 hover:bg-blue-600"><Edit className="w-5 h-5" /> Save Changes</button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* VIEW MODAL */}
          <AnimatePresence>
            {showViewModal && selectedProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="luxury-card w-full max-w-lg">
                  <div className="flex items-center justify-between p-6 border-b border-luxury-blue-800/30">
                    <h2 className="text-xl font-semibold">Product Details</h2>
                    <button onClick={() => setShowViewModal(false)} className="p-2 rounded-lg hover:bg-luxury-blue-900/50 text-muted-foreground hover:text-foreground transition-colors"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="aspect-video rounded-xl overflow-hidden bg-luxury-blue-900/30">
                      {selectedProduct.images && selectedProduct.images[0] ? (
                        <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><ImagePlus className="w-12 h-12 text-luxury-gold-400/50" /></div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold">{selectedProduct.name}</h3>
                      <p className="text-muted-foreground">{selectedProduct.slug}</p>
                      <div className="flex items-center gap-4 py-2">
                        <span className="text-2xl font-bold text-luxury-gold-400">${selectedProduct.price.toLocaleString()}</span>
                        {selectedProduct.comparePrice > 0 && <span className="text-lg text-muted-foreground line-through">${selectedProduct.comparePrice.toLocaleString()}</span>}
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Category</p><p className="font-medium">{selectedProduct.category}</p></div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Subcategory</p><p className="font-medium">{selectedProduct.subcategory}</p></div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Stock</p><p className={cn("font-medium", selectedProduct.stock <= 5 ? "text-red-400" : "text-green-400")}>{selectedProduct.stock} units</p></div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20">
                          <p className="text-muted-foreground">Shipping</p>
                          <p className={cn("font-medium flex items-center gap-1", selectedProduct.shippingType === "free" ? "text-green-400" : "text-luxury-gold-400")}>
                            <Truck className="w-3.5 h-3.5" />
                            {selectedProduct.shippingType === "free" ? "Free Shipping" : `$${selectedProduct.shippingPrice}`}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Rating</p><div className="flex items-center gap-1"><Star className="w-4 h-4 text-luxury-gold-400 fill-luxury-gold-400" /><span className="font-medium">{selectedProduct.rating}</span></div></div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Created</p><p className="font-medium">{selectedProduct.createdAt}</p></div>
                        <div className="p-3 rounded-lg bg-luxury-blue-900/20"><p className="text-muted-foreground">Reviews</p><p className="font-medium">{selectedProduct.reviewCount}</p></div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {selectedProduct.isFeatured && <span className="luxury-badge">Featured</span>}
                        {selectedProduct.isNew && <span className="luxury-badge bg-blue-500/10 text-blue-400 border-blue-500/20">New</span>}
                        {selectedProduct.isBestseller && <span className="luxury-badge bg-green-500/10 text-green-400 border-green-500/20">Bestseller</span>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* DELETE MODAL */}
          <AnimatePresence>
            {showDeleteModal && selectedProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="luxury-card w-full max-w-md">
                  <div className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto"><AlertTriangle className="w-8 h-8 text-red-400" /></div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Delete Product?</h3>
                      <p className="text-muted-foreground">Are you sure you want to delete <span className="text-foreground font-medium">{selectedProduct.name}</span>? This action cannot be undone.</p>
                    </div>
                    <div className="flex gap-3 justify-center pt-2">
                      <button onClick={() => setShowDeleteModal(false)} className="luxury-outline-button px-6">Cancel</button>
                      <button onClick={handleDeleteProduct} className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors flex items-center gap-2"><Trash2 className="w-4 h-4" /> Delete</button>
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