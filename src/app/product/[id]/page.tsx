"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingCart, Star, Truck, Shield, RotateCcw, ChevronRight, Minus, Plus, Share2, Check } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/sections/product-card"
import { useCartStore } from "@/store/cart"
import { useWishlistStore } from "@/store/wishlist"
import { useCurrencyStore } from "@/store/currency"
import { formatPrice, cn } from "@/lib/utils"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  subcategories: string[]
  productCount: number
}

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  images: string[]
  category: Category
  subcategory: string
  stock: number
  rating: number
  reviewCount: number
  features: string[]
  specifications: Record<string, string>
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  createdAt: Date
  updatedAt: Date
}

interface Review {
  id: string
  userName: string
  rating: number
  title: string
  comment: string
  date: string
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function ProductSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 gap-12 animate-pulse">
      <div className="space-y-4">
        <div className="aspect-square rounded-2xl bg-luxury-blue-900/30" />
        <div className="flex gap-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-20 h-20 rounded-xl bg-luxury-blue-900/30" />
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <div className="h-4 w-32 rounded bg-luxury-blue-900/30" />
        <div className="h-10 w-3/4 rounded bg-luxury-blue-900/30" />
        <div className="h-4 w-48 rounded bg-luxury-blue-900/30" />
        <div className="h-8 w-40 rounded bg-luxury-blue-900/30" />
        <div className="h-24 rounded bg-luxury-blue-900/30" />
        <div className="flex gap-2 flex-wrap">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-8 w-28 rounded-lg bg-luxury-blue-900/30" />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description")

  const addItem = useCartStore((state) => state.addItem)
  const toggleWishlist = useWishlistStore((state) => state.toggleItem)
  const isInWishlist = useWishlistStore((state) => state.isInWishlist)
  const currency = useCurrencyStore((state) => state.currency)

  // ── Fetch product + related + reviews ──────────────────────────────────────
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      setError(null)

      if (!supabase) {
        setError("Supabase client is not configured.")
        setLoading(false)
        return
      }

      // 1. Fetch the main product (try slug first, then id)
      let productData: any = null

      const { data: bySlug } = await supabase
        .from("products")
        .select(`*, category:categories(*)`)
        .eq("slug", params.id)
        .maybeSingle()

      if (bySlug) {
        productData = bySlug
      } else {
        const { data: byId } = await supabase
          .from("products")
          .select(`*, category:categories(*)`)
          .eq("id", params.id)
          .maybeSingle()
        productData = byId
      }

      if (!productData) {
        setError("Product not found.")
        setLoading(false)
        return
      }

      // Normalise shape to match the rest of the page
      const normalised: Product = {
        ...productData,
        category: productData.category ?? {
          id: "", name: "", slug: "", description: "", image: "", subcategories: [], productCount: 0,
        },
        comparePrice: productData.compare_price ?? undefined,
        reviewCount: productData.review_count ?? 0,
        isFeatured: productData.is_featured ?? false,
        isNew: productData.is_new ?? false,
        isBestseller: productData.is_bestseller ?? false,
        createdAt: new Date(productData.created_at),
        updatedAt: new Date(productData.updated_at),
      }

      setProduct(normalised)

      // 2. Fetch related products (same category, exclude current)
      const { data: related } = await supabase
        .from("products")
        .select(`*, category:categories(*)`)
        .eq("category_id", productData.category_id)
        .neq("id", productData.id)
        .limit(4)

      setRelatedProducts(
        (related ?? []).map((p: any) => ({
          ...p,
          category: p.category ?? { id: "", name: "", slug: "", description: "", image: "", subcategories: [], productCount: 0 },
          comparePrice: p.compare_price ?? undefined,
          reviewCount: p.review_count ?? 0,
          isFeatured: p.is_featured ?? false,
          isNew: p.is_new ?? false,
          isBestseller: p.is_bestseller ?? false,
          createdAt: new Date(p.created_at),
          updatedAt: new Date(p.updated_at),
        }))
      )

      // 3. Fetch reviews
      const { data: reviewData } = await supabase
        .from("reviews")
        .select("*")
        .eq("product_id", productData.id)
        .order("created_at", { ascending: false })

      setReviews(
        (reviewData ?? []).map((r: any) => ({
          id: r.id,
          userName: r.user_name ?? r.userName ?? "Anonymous",
          rating: r.rating,
          title: r.title ?? "",
          comment: r.comment ?? "",
          date: r.created_at?.slice(0, 10) ?? "",
        }))
      )

      setLoading(false)
    }

    fetchProduct()
  }, [params.id])

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleAddToCart = () => {
    if (!product) return
    addItem(product, quantity)
    toast.success(`${quantity}x ${product.name} added to cart!`)
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="luxury-container py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-luxury-gold-300 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/shop" className="hover:text-luxury-gold-300 transition-colors">Shop</Link>
          {product && (
            <>
              <ChevronRight className="w-4 h-4" />
              <Link href={`/categories/${product.category.slug}`} className="hover:text-luxury-gold-300 transition-colors">
                {product.category.name}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{product.name}</span>
            </>
          )}
        </div>

        {/* Error state */}
        {error && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <p className="text-xl font-semibold text-muted-foreground mb-4">{error}</p>
            <Link href="/shop" className="luxury-button">Back to Shop</Link>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && !error && <ProductSkeleton />}

        {/* Main content */}
        {!loading && !error && product && (
          <>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* ── Product Images ── */}
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-luxury-blue-900/30 mb-4">
                  <Image
                    src={product.images[selectedImage] || "/images/placeholder.jpg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.isBestseller && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-luxury-gold-500 text-luxury-blue-950 text-xs font-bold rounded-full">
                      BESTSELLER
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all",
                        selectedImage === i
                          ? "border-luxury-gold-500"
                          : "border-luxury-blue-800/30 hover:border-luxury-blue-700/50"
                      )}
                    >
                      <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* ── Product Info ── */}
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
                <div className="flex items-center gap-2 mb-4">
                  <Link
                    href={`/categories/${product.category.slug}`}
                    className="text-sm text-luxury-gold-400 hover:underline"
                  >
                    {product.category.name}
                  </Link>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{product.subcategory}</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold font-display mb-4">{product.name}</h1>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < Math.floor(product.rating)
                            ? "text-luxury-gold-400 fill-luxury-gold-400"
                            : "text-luxury-blue-800"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <span className="text-3xl font-bold text-luxury-gold-400">
                    {formatPrice(product.price, currency)}
                  </span>
                  {product.comparePrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.comparePrice, currency)}
                    </span>
                  )}
                  {product.comparePrice && (
                    <span className="px-3 py-1 bg-red-500/10 text-red-400 text-sm font-semibold rounded-full">
                      Save {formatPrice(product.comparePrice - product.price, currency)}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>

                {/* Features */}
                {product.features?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.features.map((feature) => (
                      <span
                        key={feature}
                        className="flex items-center gap-1 px-3 py-1.5 bg-luxury-blue-900/30 border border-luxury-blue-800/30 rounded-lg text-sm text-muted-foreground"
                      >
                        <Check className="w-3 h-3 text-luxury-gold-400" /> {feature}
                      </span>
                    ))}
                  </div>
                )}

                {/* Quantity & Actions */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 flex items-center justify-center hover:border-luxury-gold-500/30 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-10 h-10 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 flex items-center justify-center hover:border-luxury-gold-500/30 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className="luxury-button flex-1 flex items-center justify-center gap-2 min-w-[200px] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    className={cn(
                      "w-12 h-12 rounded-lg border flex items-center justify-center transition-all",
                      isInWishlist(product.id)
                        ? "bg-red-500/10 border-red-500/30 text-red-400"
                        : "bg-luxury-blue-900/30 border-luxury-blue-800/30 text-muted-foreground hover:border-luxury-gold-500/30"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", isInWishlist(product.id) && "fill-current")} />
                  </button>

                  <button className="w-12 h-12 rounded-lg bg-luxury-blue-900/30 border border-luxury-blue-800/30 flex items-center justify-center text-muted-foreground hover:border-luxury-gold-500/30 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Truck, text: "Free Shipping" },
                    { icon: Shield, text: "2 Year Warranty" },
                    { icon: RotateCcw, text: "30 Day Returns" },
                  ].map((badge) => (
                    <div
                      key={badge.text}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-luxury-blue-900/20 border border-luxury-blue-800/20"
                    >
                      <badge.icon className="w-5 h-5 text-luxury-gold-400" />
                      <span className="text-xs text-muted-foreground text-center">{badge.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ── Tabs ── */}
            <div className="mt-16">
              <div className="flex gap-8 border-b border-luxury-blue-800/30 mb-8">
                {(["description", "specs", "reviews"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "pb-4 text-sm font-medium capitalize transition-colors relative",
                      activeTab === tab ? "text-luxury-gold-400" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab === "specs" ? "Specifications" : tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold-400" />
                    )}
                  </button>
                ))}
              </div>

              {activeTab === "description" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </motion.div>
              )}

              {activeTab === "specs" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications ?? {}).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between p-4 rounded-xl bg-luxury-blue-900/20 border border-luxury-blue-800/20"
                    >
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "reviews" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  {reviews.length === 0 && (
                    <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
                  )}
                  {reviews.map((review) => (
                    <div key={review.id} className="luxury-card p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-luxury-gold-500/10 flex items-center justify-center">
                          <span className="text-luxury-gold-400 font-semibold">{review.userName[0]}</span>
                        </div>
                        <div>
                          <p className="font-semibold">{review.userName}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "w-3 h-3",
                                  i < review.rating
                                    ? "text-luxury-gold-400 fill-luxury-gold-400"
                                    : "text-luxury-blue-800"
                                )}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="ml-auto text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* ── Related Products ── */}
            {relatedProducts.length > 0 && (
              <div className="mt-20">
                <h2 className="text-2xl font-bold font-display mb-8">
                  You May Also <span className="luxury-gradient-text">Like</span>
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedProducts.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
