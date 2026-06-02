"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle, Package, Mail, ArrowRight, Home } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="luxury-container py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-luxury-gold-500/10 border-2 border-luxury-gold-500/30 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-luxury-gold-400" />
          </div>

          <h1 className="text-4xl font-bold font-display mb-4">
            Order <span className="luxury-gradient-text">Confirmed!</span>
          </h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Thank you for your purchase. Your order has been successfully placed and is being processed.
          </p>

          <div className="luxury-card p-8 mb-8 text-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-luxury-blue-900/50 flex items-center justify-center">
                <Package className="w-6 h-6 text-luxury-gold-400" />
              </div>
              <div>
                <p className="font-semibold">Order #LS-2024-001234</p>
                <p className="text-sm text-muted-foreground">Estimated delivery: 3-5 business days</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-luxury-blue-900/50 flex items-center justify-center">
                <Mail className="w-6 h-6 text-luxury-gold-400" />
              </div>
              <div>
                <p className="font-semibold">Confirmation Email Sent</p>
                <p className="text-sm text-muted-foreground">Check your inbox for order details</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="luxury-button inline-flex items-center gap-2">
              Continue Shopping <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="luxury-outline-button inline-flex items-center gap-2">
              <Home className="w-5 h-5" /> View Orders
            </Link>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
