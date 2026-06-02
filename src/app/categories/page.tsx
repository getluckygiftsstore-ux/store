"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import NextImage from "next/image"
import Link from "next/link"
import { Star, Zap, ArrowRight, Crown, Diamond, Car, Watch, Smartphone, Laptop, Banknote, Loader2 } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { cn } from "@/lib/utils"

// Icon map to convert string icon names (stored in DB) to components
const iconMap: Record<string, React.ElementType> = {
  Star,
  Zap,
  Crown,
  Diamond,
  Car,
  Watch,
  Smartphone,
  Laptop,
  Banknote,
}

// Color fallback if DB doesn't have one
const colorFallbacks = [
  "from-luxury-gold-600 to-luxury-gold-400",
  "from-luxury-blue-600 to-luxury-blue-400",
  "from-purple-600 to-purple-400",
]

type Category = {
  id: string
  name: string
  slug: string
  description?: string
  icon?: string
  color?: string
  productCount?: number
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("/api/categories")
        if (!res.ok) throw new Error("Failed to fetch categories")
        const data = await res.json()
        setCategories(data)
      } catch (err: any) {
        setError(err.message || "Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <div className="relative min-h-[420px] md:min-h-[500px] flex items-center overflow-hidden">
        <NextImage
          src="/shop-hero.png"
          alt="Categories Hero"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        <div className="relative z-10 luxury-container w-full py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4 text-white drop-shadow-lg">
              Browse <span className="luxury-gradient-text">Categories</span>
            </h1>
            <p className="text-white/80 text-base leading-relaxed">
              Explore our carefully curated categories featuring premium products selected for their quality, style, and exceptional value.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="luxury-container py-20">
        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-24 text-red-400">
            <p>{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && categories.length === 0 && (
          <div className="text-center py-24 text-muted-foreground">
            <p>No categories found.</p>
          </div>
        )}

        {/* Categories List */}
        {!loading && !error && categories.length > 0 && (
          <div className="space-y-16">
            {categories.map((category, catIndex) => {
              const IconComponent = iconMap[category.icon || "Star"] || Star
              const colorClass = category.color || colorFallbacks[catIndex % colorFallbacks.length]

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1 }}
                >
                  {/* Category Header Banner */}
                  <div className={cn("relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-r p-8", colorClass)}>
                    <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
                    <div className="relative flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-1">{category.name}</h2>
                        {category.description && (
                          <p className="text-white/80">{category.description}</p>
                        )}
                        {category.productCount !== undefined && (
                          <p className="text-white/60 text-sm mt-1">{category.productCount} products</p>
                        )}
                      </div>
                      <Link
                        href={`/categories/${category.slug || category.id}`}
                        className="ml-auto hidden md:flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-xl text-white font-medium hover:bg-white/30 transition-colors"
                      >
                        View All <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>

                  {/* Mobile "View All" button */}
                  <div className="md:hidden mb-4">
                    <Link
                      href={`/categories/${category.slug || category.id}`}
                      className="flex items-center gap-2 px-4 py-2 border border-luxury-gold-500/30 rounded-xl text-luxury-gold-400 font-medium text-sm w-fit hover:bg-luxury-gold-500/10 transition-colors"
                    >
                      View All <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Shop Link Card */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <Link href={`/shop?category=${category.slug || category.id}`}>
                        <div className="luxury-card p-6 hover:border-luxury-gold-500/30 transition-all group">
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 flex items-center justify-center">
                              <IconComponent className="w-6 h-6 text-luxury-gold-400" />
                            </div>
                          </div>
                          <h3 className="text-lg font-semibold mb-1 group-hover:text-luxury-gold-300 transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {category.description || "Explore this category"}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
