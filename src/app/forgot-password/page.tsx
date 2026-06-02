"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Mail, ArrowLeft, Crown, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import toast from "react-hot-toast"

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
    toast.success("Reset link sent to your email!")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="luxury-container py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
          <div className="luxury-card p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 flex items-center justify-center shadow-lg shadow-luxury-gold-500/20">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold font-display">Reset Password</h1>
              <p className="text-muted-foreground text-sm mt-2">
                {isSubmitted ? "Check your email for reset instructions" : "Enter your email to receive reset instructions"}
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-muted-foreground">
                  We've sent a password reset link to<br />
                  <span className="text-luxury-gold-400 font-medium">{email}</span>
                </p>
                <Link href="/login" className="luxury-button inline-flex items-center gap-2">
                  Back to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="luxury-input w-full pl-12"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="luxury-button w-full justify-center flex items-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Send Reset Link"
                  )}
                </button>
              </form>
            )}

            <div className="mt-6 text-center">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm text-luxury-gold-400 hover:text-luxury-gold-300 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
