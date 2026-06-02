"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, ArrowRight, Crown } from "lucide-react"
import { signIn } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import toast from "react-hot-toast"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ email: "", password: "" })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const result = await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirect: false,
    })

    setIsLoading(false)

    if (result?.error) {
      toast.error("Invalid email or password")
    } else {
      toast.success("Welcome back!", { icon: "👋" })
      router.push("/")
      router.refresh()
    }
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
              <h1 className="text-2xl font-bold font-display">Welcome Back</h1>
              <p className="text-muted-foreground text-sm mt-2">Sign in to your LuckyStore account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
                <input
                  type="email" placeholder="Email Address" required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="luxury-input w-full pl-12"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
                <input
                  type={showPassword ? "text" : "password"} placeholder="Password" required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="luxury-input w-full pl-12 pr-12"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" className="rounded border-luxury-blue-800/30 bg-luxury-blue-900/50" />
                  Remember me
                </label>
                <Link href="/forgot-password" className="text-luxury-gold-400 hover:text-luxury-gold-300 transition-colors">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" disabled={isLoading}
                className="luxury-button w-full justify-center flex items-center gap-2 disabled:opacity-50">
                {isLoading
                  ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <><span>Sign In</span><ArrowRight className="w-5 h-5" /></>
                }
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="text-luxury-gold-400 hover:text-luxury-gold-300 transition-colors font-medium">
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  )
}
