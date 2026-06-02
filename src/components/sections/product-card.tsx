"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Heart, ShoppingCart, Star, Eye } from "lucide-react"
import { Product } from "@/types"
import { formatPrice } from "@/lib/utils"
import { useCartStore } from "@/store/cart"
import { useWishlistStore } from "@/store/wishlist"
import { useCurrencyStore } from "@/store/currency"
import { cn } from "@/lib/utils"
import toast from "react-hot-toast"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const toggleWishlist = useWishlistStore((state) => state.toggleItem)
  const isInWishlist = useWishlistStore((state) => state.isInWishlist)
  const currency = useCurrencyStore((state) => state.currency)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    toast.success(`${product.name} added to cart!`, {
      icon: '🛒',
      style: {
        background: '#0f1d4d',
        color: '#fbbf24',
        border: '1px solid rgba(251, 191, 36, 0.3)',
      },
    })
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
    const inList = isInWishlist(product.id)
    toast.success(inList ? 'Removed from wishlist' : 'Added to wishlist!', {
      icon: inList ? '💔' : '❤️',
      style: {
        background: '#0f1d4d',
        color: '#fbbf24',
        border: '1px solid rgba(251, 191, 36, 0.3)',
      },
    })
  }

  return (
    <Link href={`/product/${product.slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "group relative bg-card rounded-2xl overflow-hidden border border-luxury-blue-800/30 hover:border-luxury-gold-500/30 transition-all duration-500",
          className
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-luxury-blue-900/50">
          <Image
            src={product.images[0] || "/images/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button
              onClick={handleAddToCart}
              className="w-12 h-12 rounded-full bg-luxury-gold-500 text-luxury-blue-950 flex items-center justify-center hover:bg-luxury-gold-400 hover:scale-110 transition-all shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button
              onClick={handleToggleWishlist}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-lg",
                isInWishlist(product.id)
                  ? "bg-red-500 text-white"
                  : "bg-white text-luxury-blue-950 hover:bg-red-50"
              )}
            >
              <Heart className={cn("w-5 h-5", isInWishlist(product.id) && "fill-current")} />
            </button>
            <button className="w-12 h-12 rounded-full bg-white text-luxury-blue-950 flex items-center justify-center hover:bg-luxury-gold-50 hover:scale-110 transition-all shadow-lg">
              <Eye className="w-5 h-5" />
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="px-3 py-1 bg-luxury-blue-600 text-white text-xs font-semibold rounded-full">
                NEW
              </span>
            )}
            {product.isBestseller && (
              <span className="px-3 py-1 bg-luxury-gold-500 text-luxury-blue-950 text-xs font-semibold rounded-full">
                BESTSELLER
              </span>
            )}
            {product.comparePrice && (
              <span className="px-3 py-1 bg-red-500/90 text-white text-xs font-semibold rounded-full">
                SALE
              </span>
            )}
          </div>

          {/* Stock Badge */}
          {product.stock <= 5 && product.stock > 0 && (
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-red-500/90 text-white text-xs font-semibold rounded-full">
              Only {product.stock} left
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3.5 h-3.5",
                  i < Math.floor(product.rating)
                    ? "text-luxury-gold-400 fill-luxury-gold-400"
                    : "text-luxury-blue-800"
                )}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
          </div>

          <h3 className="font-semibold text-foreground mb-1 group-hover:text-luxury-gold-300 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-luxury-gold-400">
                {formatPrice(product.price, currency)}
              </span>
              {product.comparePrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.comparePrice, currency)}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className="w-10 h-10 rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center text-luxury-gold-400 hover:bg-luxury-gold-500 hover:text-luxury-blue-950 transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
