"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Gift } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useCartStore } from "@/store/cart"
import { useCurrencyStore } from "@/store/currency"
import { formatPrice } from "@/lib/utils"
import toast from "react-hot-toast"

export default function CartPage() {
  const { cart, updateQuantity, removeItem, applyCoupon, removeCoupon } = useCartStore()
  const currency = useCurrencyStore((state) => state.currency)
  const [couponCode, setCouponCode] = useState("")

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "LUCKY10") {
      const discount = cart.subtotal * 0.1
      applyCoupon(couponCode, discount)
      toast.success("Coupon applied! 10% discount 🎉")
      setCouponCode("")
    } else {
      toast.error("Invalid coupon code")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="luxury-container py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
            Shopping <span className="luxury-gradient-text">Cart</span>
          </h1>
          <p className="text-muted-foreground mb-8">{cart.items.length} item{cart.items.length !== 1 ? "s" : ""} in your cart</p>
        </motion.div>

        {cart.items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-20 h-20 text-luxury-blue-800 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Discover our luxury collection</p>
            <Link href="/shop" className="luxury-button inline-flex items-center gap-2">
              Continue Shopping <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item, index) => (
                <motion.div key={item.id}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="luxury-card p-6 flex gap-6">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-luxury-blue-900/50">
                    <Image src={item.product.images[0] || "/images/placeholder.jpg"} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/product/${item.product.slug}`} className="font-semibold hover:text-luxury-gold-300 transition-colors">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">{item.product.category.name}</p>
                      </div>
                      <button onClick={() => { removeItem(item.id); toast.success("Item removed") }}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 flex items-center justify-center hover:border-luxury-gold-500/30 transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 flex items-center justify-center hover:border-luxury-gold-500/30 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="font-bold text-luxury-gold-400">
                        {formatPrice(item.product.price * item.quantity, currency)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="luxury-card p-6 sticky top-24 space-y-4">
                <h2 className="text-xl font-semibold">Order Summary</h2>

                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Gift className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gold-400" />
                    <input
                      placeholder="Coupon code" value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                      className="luxury-input w-full pl-9 py-2 text-sm" />
                  </div>
                  <button onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-luxury-gold-500/10 border border-luxury-gold-500/30 text-luxury-gold-400 rounded-lg text-sm hover:bg-luxury-gold-500/20 transition-colors">
                    Apply
                  </button>
                </div>
                {cart.couponCode && (
                  <div className="flex items-center justify-between text-sm text-green-400 bg-green-500/10 px-3 py-2 rounded-lg">
                    <span>Coupon &quot;{cart.couponCode}&quot; applied!</span>
                    <button onClick={removeCoupon} className="hover:text-green-300 text-xs">Remove</button>
                  </div>
                )}

                <div className="border-t border-luxury-blue-800/30 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span><span>{formatPrice(cart.subtotal, currency)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (5%)</span><span>{formatPrice(cart.tax, currency)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{cart.shipping === 0 ? "Free" : formatPrice(cart.shipping, currency)}</span>
                  </div>
                  {cart.discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span><span>-{formatPrice(cart.discount, currency)}</span>
                    </div>
                  )}
                </div>
                <div className="border-t border-luxury-blue-800/30 pt-4 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="luxury-gradient-text">{formatPrice(cart.total, currency)}</span>
                </div>
                <Link href="/checkout" className="luxury-button w-full justify-center flex items-center gap-2">
                  Checkout <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/shop" className="text-center text-sm text-muted-foreground hover:text-luxury-gold-300 transition-colors block">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
