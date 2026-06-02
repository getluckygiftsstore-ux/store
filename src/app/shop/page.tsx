"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { SlidersHorizontal, Grid3X3, LayoutList, ChevronDown, Loader2 } from "lucide-react"
import NextImage from "next/image"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/sections/product-card"
import { cn } from "@/lib/utils"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "bestseller", label: "Best Sellers" },
]

function mapSupabaseProduct(p: any) {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description || "",
    price: p.price,
    comparePrice: p.original_price || p.price,
    images: p.images || [],
    category: {
      id: p.category,
      name: p.category,
      slug: p.category,
      description: "",
      image: "",
      subcategories: [],
      productCount: 0,
    },
    subcategory: p.category,
    stock: p.stock || 0,
    rating: p.rating || 0,
    reviewCount: p.reviews_count || 0,
    features: [],
    specifications: {},
    isFeatured: p.is_featured || false,
    isNew: p.is_new || false,
    isBestseller: p.badge === "BESTSELLER" || p.badge === "Bestseller",
    createdAt: new Date(p.created_at),
    updatedAt: new Date(p.created_at),
  }
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState([0, 1000000])
  const [showFilters, setShowFilters] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true })

      if (!error && data) {
        setCategories(data)
      }
    }
    fetchCategories()
  }, [])

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      setError(null)
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        setError("Failed to load products. Please try again.")
      } else {
        setProducts((data || []).map(mapSupabaseProduct))
      }
      setLoading(false)
    }
    fetchProducts()
  }, [])

  const filteredProducts = products
    .filter((product) => {
      if (selectedCategory !== "all" && product.category.name !== selectedCategory) return false
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.createdAt.getTime() - a.createdAt.getTime()
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "bestseller":
          return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)
      }
    })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative min-h-[420px] md:min-h-[500px] flex items-center overflow-hidden">
        <NextImage
          src="/shop-hero.png"
          alt="Shop Hero"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 luxury-container w-full py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center justify-between gap-10"
          >
            <div className="flex-1 max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold font-display mb-4 text-white drop-shadow-lg">
                Our <span className="luxury-gradient-text">Collection</span>
              </h1>
              <p className="text-white/80 text-base leading-relaxed">
                Browse our extensive range of high-quality products, thoughtfully curated to meet your needs.
                From innovative essentials to luxury favorites, find everything you're looking for with confidence and convenience.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="luxury-container py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 text-sm hover:border-luxury-gold-500/30 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            <button
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                selectedCategory === "all"
                  ? "bg-luxury-gold-500 text-luxury-blue-950"
                  : "bg-luxury-blue-900/30 text-foreground/70 hover:bg-luxury-blue-800/50"
              )}
            >
              All Products
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                  selectedCategory === cat.name
                    ? "bg-luxury-gold-500 text-luxury-blue-950"
                    : "bg-luxury-blue-900/30 text-foreground/70 hover:bg-luxury-blue-800/50"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 text-sm focus:outline-none focus:border-luxury-gold-500/30"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
            <div className="flex items-center gap-1 bg-luxury-blue-900/50 rounded-lg border border-luxury-blue-800/30 p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={cn("p-2 rounded-md transition-colors", viewMode === "grid" ? "bg-luxury-gold-500/20 text-luxury-gold-400" : "text-muted-foreground")}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn("p-2 rounded-md transition-colors", viewMode === "list" ? "bg-luxury-gold-500/20 text-luxury-gold-400" : "text-muted-foreground")}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-8 p-6 rounded-xl bg-luxury-blue-900/30 border border-luxury-blue-800/30"
          >
            <h3 className="text-sm font-semibold mb-4">Price Range</h3>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="luxury-input w-32"
                placeholder="Min"
              />
              <span className="text-muted-foreground">to</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="luxury-input w-32"
                placeholder="Max"
              />
            </div>
          </motion.div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 text-luxury-gold-400 animate-spin" />
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-20">
            <p className="text-red-400 text-lg">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 rounded-lg bg-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/30 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div
              className={cn(
                "grid gap-6",
                viewMode === "grid" ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
              )}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
