"use client"

import { useState, useEffect } from "react"
import NextImage from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ShoppingCart,
  Heart,
  Search,
  Menu,
  X,
  User,
  ChevronDown,
  Globe,
  Crown,
  LogOut,
  Settings,
  Package,
  LayoutDashboard,
} from "lucide-react"
import { useCartStore } from "@/store/cart"
import { useWishlistStore } from "@/store/wishlist"
import { useCurrencyStore } from "@/store/currency"
import { cn, formatPrice } from "@/lib/utils"
import { useTranslation, LANGUAGES } from "@/i18n"

const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "AED", symbol: "AED", name: "UAE Dirham" },
  { code: "EUR", symbol: "€", name: "Euro" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const { lang, setLang, t } = useTranslation()

  const pathname = usePathname()
  const cartCount = useCartStore((state) => state.getItemCount())
  const wishlistCount = useWishlistStore((state) => state.items.length)
  const currency = useCurrencyStore((state) => state.currency)
  const setCurrency = useCurrencyStore((state) => state.setCurrency)
  const { data: session } = useSession()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const navLinks = [
    { href: "/shop", label: t?.nav?.shop || "Shop" },
    { href: "/categories", label: t?.nav?.categories || "Categories" },
    { href: "/about", label: t?.nav?.about || "About Us" },
    { href: "/faq", label: t?.nav?.faq || "FAQ" },
    { href: "/contact", label: t?.nav?.contact || "Contact Us" },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-luxury-blue-950 border-b border-luxury-blue-800/30">
        <div className="luxury-container">
          <div className="relative flex items-center justify-between h-10 text-xs">
            <div className="hidden md:flex items-center gap-6 text-luxury-gold-300/70">
              <span className="w-px h-4 bg-luxury-blue-800" />
              <span>{t?.header?.support || "24/7 Premium Support"}</span>
            </div>

            {/* Center tagline */}
            <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 text-luxury-gold-300/80 font-medium tracking-widest uppercase text-[11px]">
              <Crown className="w-3 h-3 text-luxury-gold-400" />
              <span>Your Lucky Luxury Collection</span>
              <Crown className="w-3 h-3 text-luxury-gold-400" />
            </div>

            <div className="flex items-center gap-4 ml-auto">

              {/* Currency Switcher */}
              <div className="relative">
                <button
                  onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                  className="flex items-center gap-1 text-luxury-gold-300/70 hover:text-luxury-gold-300 transition-colors"
                >
                  {currencies.find(c => c.code === currency)?.symbol} {currency}
                  <ChevronDown className="w-3 h-3" />
                </button>
                <AnimatePresence>
                  {isCurrencyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-40 bg-luxury-blue-900 border border-luxury-blue-800/50 rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                      {currencies.map((curr) => (
                        <button
                          key={curr.code}
                          onClick={() => {
                            setCurrency(curr.code)
                            setIsCurrencyOpen(false)
                          }}
                          className={cn(
                            "w-full px-4 py-2 text-left text-sm hover:bg-luxury-blue-800/50 transition-colors",
                            currency === curr.code ? "text-luxury-gold-400 bg-luxury-blue-800/30" : "text-foreground/70"
                          )}
                        >
                          {curr.symbol} {curr.code} - {curr.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <span className="w-px h-4 bg-luxury-blue-800" />

              {/* Language Switcher — مربوط بنظام الترجمة */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 text-luxury-gold-300/70 hover:text-luxury-gold-300 transition-colors"
                >
                  <Globe className="w-3 h-3" />
                  <span className="hidden sm:inline">{lang.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-40 bg-luxury-blue-900 border border-luxury-blue-800/50 rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                      {LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => {
                            setLang(l.code)
                            setIsLangOpen(false)
                          }}
                          className={cn(
                            "w-full px-4 py-2 text-left text-sm hover:bg-luxury-blue-800/50 transition-colors",
                            lang === l.code ? "text-luxury-gold-400 bg-luxury-blue-800/30" : "text-foreground/70"
                          )}
                        >
                          {l.flag} {l.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          isScrolled
            ? "bg-luxury-blue-950/95 backdrop-blur-xl border-b border-luxury-blue-800/30 shadow-2xl shadow-black/20"
            : "bg-luxury-blue-950/80 backdrop-blur-md border-b border-luxury-blue-800/20"
        )}
      >
        <div className="luxury-container">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <NextImage
                src="/logo.png"
                alt="LuckyStore"
                width={40}
                height={40}
                className="h-10 w-10 object-contain group-hover:opacity-90 transition-opacity"
                priority
              />
              <span className="text-xl font-bold luxury-gradient-text hidden sm:block">
                LuckyStore
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "nav-link text-base font-semibold transition-colors pb-1 tracking-wide",
                    pathname === link.href
                      ? "text-luxury-gold-400"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">

              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-foreground/70 hover:text-luxury-gold-400 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2 text-foreground/70 hover:text-luxury-gold-400 transition-colors"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-luxury-gold-500 text-luxury-blue-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-foreground/70 hover:text-luxury-gold-400 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-luxury-gold-500 text-luxury-blue-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="p-2 text-foreground/70 hover:text-luxury-gold-400 transition-colors"
                >
                  <User className="w-5 h-5" />
                </button>
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-luxury-blue-900 border border-luxury-blue-800/50 rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-luxury-blue-800/30">
                        <p className="text-sm font-semibold text-foreground">
                          {session?.user ? session.user.name || "User" : "Guest User"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {session?.user ? session.user.email : "Sign in to access your account"}
                        </p>
                      </div>
                      <div className="p-2">
                        {session?.user ? (
                          <>
                            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground/70 hover:text-luxury-gold-300 hover:bg-luxury-blue-800/30 rounded-lg transition-colors">
                              <LayoutDashboard className="w-4 h-4" /> {t?.nav?.dashboard || "Dashboard"}
                            </Link>
                            {session.user.role === "ADMIN" && (
                              <Link href="/admin" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground/70 hover:text-luxury-gold-300 hover:bg-luxury-blue-800/30 rounded-lg transition-colors">
                                <Settings className="w-4 h-4" /> Admin Panel
                              </Link>
                            )}
                            <button onClick={() => signOut()} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                              <LogOut className="w-4 h-4" /> {t?.nav?.signOut || "Sign Out"}
                            </button>
                          </>
                        ) : (
                          <>
                            <Link href="/login" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground/70 hover:text-luxury-gold-300 hover:bg-luxury-blue-800/30 rounded-lg transition-colors">
                              <User className="w-4 h-4" /> {t?.nav?.signIn || "Sign In"}
                            </Link>
                            <Link href="/register" className="flex items-center gap-3 px-3 py-2 text-sm text-foreground/70 hover:text-luxury-gold-300 hover:bg-luxury-blue-800/30 rounded-lg transition-colors">
                              <Settings className="w-4 h-4" /> {t?.nav?.register || "Register"}
                            </Link>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-foreground/70 hover:text-luxury-gold-400 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-luxury-blue-800/30 bg-luxury-blue-950/95 backdrop-blur-xl"
            >
              <div className="luxury-container py-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold-400" />
                  <input
                    type="text"
                    placeholder={t?.common?.search || "Search for luxury products..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 transition-all"
                    autoFocus
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-luxury-blue-800/30 bg-luxury-blue-950/95 backdrop-blur-xl"
            >
              <div className="luxury-container py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block py-3 px-4 rounded-lg text-lg font-medium transition-colors",
                      pathname === link.href
                        ? "bg-luxury-gold-500/10 text-luxury-gold-400"
                        : "text-foreground/70 hover:bg-luxury-blue-800/30 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Mobile Language Switcher */}
                <div className="pt-2">
                  <p className="px-4 text-xs text-muted-foreground mb-2">{t?.common?.language || "Language"}</p>
                  <div className="flex gap-2 px-4">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => setLang(l.code)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border",
                          lang === l.code
                            ? "bg-luxury-gold-500/20 text-luxury-gold-400 border-luxury-gold-500/40"
                            : "text-foreground/60 border-luxury-blue-800/40 hover:border-luxury-gold-500/30"
                        )}
                      >
                        {l.flag} {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-luxury-blue-800/30 space-y-2">
                  {session?.user ? (
                    <>
                      <Link href="/dashboard" className="flex items-center gap-3 py-3 px-4 text-foreground/70 hover:text-luxury-gold-300">
                        <LayoutDashboard className="w-5 h-5" /> {t?.nav?.dashboard || "Dashboard"}
                      </Link>
                      <button onClick={() => signOut()} className="w-full flex items-center gap-3 py-3 px-4 text-red-400 hover:text-red-300">
                        <LogOut className="w-5 h-5" /> {t?.nav?.signOut || "Sign Out"}
                      </button>
                    </>
                  ) : (
                    <Link href="/login" className="flex items-center gap-3 py-3 px-4 text-foreground/70 hover:text-luxury-gold-300">
                      <User className="w-5 h-5" /> {t?.nav?.signIn || "Sign In"}
                    </Link>
                  )}
                  <Link href="/wishlist" className="flex items-center gap-3 py-3 px-4 text-foreground/70 hover:text-luxury-gold-300">
                    <Heart className="w-5 h-5" /> {t?.nav?.wishlist || "Wishlist"} ({wishlistCount})
                  </Link>
                  <Link href="/cart" className="flex items-center gap-3 py-3 px-4 text-foreground/70 hover:text-luxury-gold-300">
                    <ShoppingCart className="w-5 h-5" /> {t?.nav?.cart || "Cart"} ({cartCount})
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
