"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Heart, ShoppingBag, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/sections/product-card"
import { useWishlistStore } from "@/store/wishlist"

export default function WishlistPage() {
  const { items } = useWishlistStore()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="luxury-container py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
            My <span className="luxury-gradient-text">Wishlist</span>
          </h1>
          <p className="text-muted-foreground mb-8">{items.length} items saved</p>
        </motion.div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-20 h-20 text-luxury-blue-800 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">Save your favorite items to purchase later</p>
            <Link href="/shop" className="luxury-button inline-flex items-center gap-2">
              Explore Products <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
