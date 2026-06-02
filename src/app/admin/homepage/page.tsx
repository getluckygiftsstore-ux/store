"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, Save, RotateCcw, Plus, Trash2, GripVertical,
  Eye, EyeOff, ChevronDown, ChevronUp, X, Check, AlertCircle,
  CheckCircle2, Loader2, Home, Image as ImageIcon, Type,
  Star, Gift, Zap, Shield, Truck, Clock, Sparkles, TrendingUp,
  ArrowRight, Hash, Megaphone, Users, DollarSign, Award,
  Edit3, ToggleLeft, ToggleRight, Move, PlusCircle, Layers,
  MessageSquare, Layout, Palette,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage", active: true },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

// ─── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ message, type, onClose }: any) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  const styles: Record<string, string> = {
    success: "border-green-500/30 bg-green-500/10 text-green-300",
    error:   "border-red-500/30 bg-red-500/10 text-red-300",
    info:    "border-luxury-gold-500/30 bg-luxury-gold-500/10 text-luxury-gold-300",
  }
  const icons: Record<string, any> = {
    success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    error:   <AlertCircle  className="w-5 h-5 text-red-400" />,
    info:    <Check        className="w-5 h-5 text-luxury-gold-400" />,
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -40, x: "-50%" }}
      animate={{ opacity: 1, y: 0, x: "-50%" }}
      exit={{ opacity: 0, y: -40, x: "-50%" }}
      className={cn(
        "fixed top-20 left-1/2 z-[70] flex items-center gap-3 px-6 py-3 rounded-xl border shadow-2xl backdrop-blur-xl",
        styles[type] || styles.info
      )}
    >
      {icons[type] || icons.info}
      <span className="font-medium text-sm">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-70"><X className="w-4 h-4" /></button>
    </motion.div>
  )
}

// ─── Section Toggle Card ────────────────────────────────────────────────────────
const SectionCard = ({ title, icon: Icon, enabled, onToggle, children, defaultOpen = false }: any) => {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={cn(
      "rounded-2xl border transition-all duration-300",
      enabled
        ? "border-luxury-blue-700/40 bg-luxury-blue-950/60"
        : "border-luxury-blue-800/20 bg-luxury-blue-950/30 opacity-60"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center border",
            enabled
              ? "bg-luxury-gold-500/15 border-luxury-gold-500/30"
              : "bg-luxury-blue-800/20 border-luxury-blue-700/20"
          )}>
            <Icon className={cn("w-4 h-4", enabled ? "text-luxury-gold-400" : "text-muted-foreground")} />
          </div>
          <div>
            <p className="font-semibold text-sm">{title}</p>
            <p className={cn("text-xs mt-0.5", enabled ? "text-green-400" : "text-muted-foreground")}>
              {enabled ? "مفعّل" : "معطّل"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Toggle */}
          <button
            onClick={onToggle}
            className={cn(
              "relative w-12 h-6 rounded-full border transition-all duration-300",
              enabled
                ? "bg-luxury-gold-500/20 border-luxury-gold-500/40"
                : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
            )}
          >
            <span className={cn(
              "absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow-sm",
              enabled
                ? "left-[26px] bg-luxury-gold-400"
                : "left-0.5 bg-luxury-blue-500"
            )} />
          </button>
          {/* Expand */}
          <button
            onClick={() => setOpen(!open)}
            className="w-8 h-8 rounded-lg bg-luxury-blue-800/30 hover:bg-luxury-blue-700/40 flex items-center justify-center transition-colors"
          >
            {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
          </button>
        </div>
      </div>
      {/* Body */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-luxury-blue-800/30 pt-4 space-y-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Input Field ───────────────────────────────────────────────────────────────
const Field = ({ label, value, onChange, type = "text", placeholder = "", rows = 0, error = "" }: any) => (
  <div className="space-y-1.5">
    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
    {rows > 0 ? (
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className={cn(
          "w-full px-3 py-2 text-sm rounded-xl bg-luxury-blue-900/40 border text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none focus:ring-1 transition-all",
          error
            ? "border-red-500/50 focus:ring-red-500/30"
            : "border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:ring-luxury-gold-500/20"
        )}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full px-3 py-2 text-sm rounded-xl bg-luxury-blue-900/40 border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all",
          error
            ? "border-red-500/50 focus:ring-red-500/30"
            : "border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:ring-luxury-gold-500/20"
        )}
      />
    )}
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
)

// ─── Repeater Row (Products / Testimonials) ────────────────────────────────────
const RepeaterItem = ({ children, onRemove, label }: any) => (
  <div className="relative rounded-xl border border-luxury-blue-700/30 bg-luxury-blue-900/30 p-4">
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-widest">{label}</span>
      <button
        onClick={onRemove}
        className="w-6 h-6 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 flex items-center justify-center transition-colors"
      >
        <X className="w-3 h-3 text-red-400" />
      </button>
    </div>
    <div className="grid grid-cols-2 gap-3">{children}</div>
  </div>
)

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function AdminHomepagePage() {
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)
  const [toast, setToast] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("sections")

  const showToast = (message: string, type = "info") => setToast({ message, type })

  // ── Section Visibility ──
  const [sections, setSections] = useState({
    hero:         true,
    ticker:       true,
    categories:   true,
    featured:     true,
    whyUs:        true,
    testimonials: true,
    cta:          true,
    stats:        true,
  })

  const toggleSection = (key: keyof typeof sections) => {
    setSections(prev => ({ ...prev, [key]: !prev[key] }))
    setHasChanges(true)
  }

  // ── Hero ──
  const [hero, setHero] = useState({
    badge:       "Premium Luxury Collection 2024",
    headline1:   "Discover",
    headline2:   "Luxury & Fortune",
    description: "Experience the ultimate luxury shopping destination. Premium products, exclusive prizes, and life-changing opportunities await you.",
    btn1Text:    "Explore Collection",
    btn1Href:    "/shop",
    btn2Text:    "View Categories",
    btn2Href:    "/categories",
    stat1Value:  "50K+",
    stat1Label:  "Happy Customers",
    stat2Value:  "$2M+",
    stat2Label:  "Prizes Won",
    stat3Value:  "500+",
    stat3Label:  "Premium Products",
  })

  // ── Ticker ──
  const [ticker, setTicker] = useState({
    items: [
      "🏆 Ahmed Hassan just won a Rolex Submariner!",
      "💰 Sarah Johnson claimed $50,000 LuckyCash!",
      "🚀 Mohammed Ali won an iPhone 15 Pro Max!",
      "🎉 Emma Wilson took home a Range Rover Sport!",
    ],
    speed: "30",
  })

  // ── Categories Section ──
  const [categoriesSection, setCategoriesSection] = useState({
    title:    "Browse by",
    titleAlt: "Category",
    subtitle: "Explore our curated collections designed for the discerning individual",
    items: [
      { id: "c1", name: "LuckyCash",    description: "Win big cash prizes",     color: "from-luxury-gold-600 to-luxury-gold-400" },
      { id: "c2", name: "Lucky Luxury", description: "Premium luxury items",    color: "from-luxury-blue-600 to-luxury-blue-400" },
      { id: "c3", name: "Lucky Tech",   description: "Cutting-edge technology", color: "from-purple-600 to-purple-400" },
    ],
  })

  // ── Featured Products ──
  const [featuredSection, setFeaturedSection] = useState({
    title:    "Featured",
    titleAlt: "Products",
    subtitle: "Handpicked luxury items and exclusive prizes available now",
    btnText:  "View All Products",
    btnHref:  "/shop",
    products: [
      { id: "1", name: "Rolex Submariner Gold",  price: "45000", badge: "Bestseller" },
      { id: "2", name: "iPhone 15 Pro Max",       price: "1299",  badge: "New" },
      { id: "3", name: "LuckyCash 1M Prize",      price: "100",   badge: "Bestseller" },
      { id: "4", name: "Range Rover Sport",        price: "95000", badge: "New" },
    ],
  })

  // ── Why Us ──
  const [whyUsSection, setWhyUsSection] = useState({
    title:    "Why Choose",
    titleAlt: "LuckyStore",
    subtitle: "We provide an unparalleled luxury shopping experience",
    features: [
      { id: "f1", title: "Secure Payments", desc: "Bank-level encryption for all transactions",      icon: "Shield" },
      { id: "f2", title: "Fast Delivery",   desc: "Express shipping worldwide within 3-5 days",      icon: "Truck" },
      { id: "f3", title: "24/7 Support",    desc: "Dedicated premium customer service team",          icon: "Clock" },
      { id: "f4", title: "Authentic Items", desc: "100% genuine luxury items guaranteed",             icon: "Sparkles" },
    ],
  })

  // ── Testimonials ──
  const [testimonialsSection, setTestimonialsSection] = useState({
    title:    "Customer",
    titleAlt: "Stories",
    subtitle: "Hear from our satisfied customers who won big",
    items: [
      { id: "t1", name: "Ahmed Hassan",   rating: "5", comment: "Won a Rolex from LuckyStore! The experience was incredible.",              product: "Rolex Submariner" },
      { id: "t2", name: "Sarah Johnson",  rating: "5", comment: "The best luxury shopping experience online. Premium products.",              product: "iPhone 15 Pro" },
      { id: "t3", name: "Mohammed Ali",   rating: "5", comment: "Won $50,000 from LuckyCash! This platform is legit and trustworthy.",        product: "LuckyCash 50K" },
    ],
  })

  // ── CTA ──
  const [ctaSection, setCtaSection] = useState({
    title:     "Ready to",
    titleAlt:  "Win Big?",
    body:      "Join thousands of winners who have transformed their lives with LuckyStore. Your next luxury prize is just a click away.",
    btnText:   "Start Shopping Now",
    btnHref:   "/shop",
  })

  // ── Stats Banner ──
  const [statsSection, setStatsSection] = useState({
    items: [
      { id: "s1", value: "$1,234,567", label: "Total Sales",     change: "+12.5%" },
      { id: "s2", value: "3,456",      label: "Total Orders",    change: "+8.2%" },
      { id: "s3", value: "12,890",     label: "Happy Customers", change: "+15.3%" },
      { id: "s4", value: "486",        label: "Products",        change: "+5%" },
    ],
  })

  // ─── Save ──────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 1500))
    setIsSaving(false)
    setHasChanges(false)
    showToast("تم حفظ الصفحة الرئيسية بنجاح!", "success")
  }

  const handleReset = () => {
    if (hasChanges && !window.confirm("هل أنت متأكد؟ سيتم فقدان جميع التغييرات.")) return
    showToast("تمت إعادة التعيين", "info")
    setHasChanges(false)
  }

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const updateHero = (k: string, v: string) => { setHero(p => ({ ...p, [k]: v })); setHasChanges(true) }
  const updateCta  = (k: string, v: string) => { setCtaSection(p => ({ ...p, [k]: v })); setHasChanges(true) }
  const updateFeatured = (k: string, v: string) => { setFeaturedSection(p => ({ ...p, [k]: v })); setHasChanges(true) }
  const updateWhyUs = (k: string, v: string) => { setWhyUsSection(p => ({ ...p, [k]: v })); setHasChanges(true) }
  const updateTestimonials = (k: string, v: string) => { setTestimonialsSection(p => ({ ...p, [k]: v })); setHasChanges(true) }
  const updateCategories = (k: string, v: string) => { setCategoriesSection(p => ({ ...p, [k]: v })); setHasChanges(true) }

  // ─── Tabs ──────────────────────────────────────────────────────────────────
  const tabs = [
    { id: "sections",      label: "الأقسام",        icon: Layers },
    { id: "hero",          label: "البانر الرئيسي", icon: Layout },
    { id: "ticker",        label: "الشريط المتحرك", icon: Megaphone },
    { id: "categories",    label: "الفئات",          icon: Hash },
    { id: "featured",      label: "المنتجات المميزة", icon: Star },
    { id: "whyUs",         label: "لماذا نحن",       icon: Award },
    { id: "testimonials",  label: "آراء العملاء",    icon: MessageSquare },
    { id: "cta",           label: "دعوة للعمل",      icon: Sparkles },
    { id: "stats",         label: "إحصائيات",        icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-luxury-blue-950/95 backdrop-blur-xl border-b border-luxury-blue-800/30">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg luxury-gradient-text">Admin Panel</span>
          </div>

          <div className="flex items-center gap-3">
            {hasChanges && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-medium"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                تغييرات غير محفوظة
              </motion.div>
            )}

            <button
              onClick={handleReset}
              disabled={!hasChanges}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border border-luxury-blue-700/40 text-muted-foreground hover:text-foreground hover:bg-luxury-blue-800/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-4 h-4" />
              إعادة تعيين
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-luxury-gold-500 to-luxury-gold-600 text-white shadow-lg shadow-luxury-gold-500/25 hover:shadow-luxury-gold-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {isSaving ? "جاري الحفظ..." : "حفظ التغييرات"}
            </button>

            <a href="/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border border-luxury-blue-700/40 text-muted-foreground hover:text-foreground hover:bg-luxury-blue-800/30 transition-all"
            >
              <Eye className="w-4 h-4" />
              معاينة
            </a>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* ── Sidebar ── */}
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-luxury-blue-950 border-l border-luxury-blue-800/30 hidden lg:block">
          <nav className="p-4 space-y-1">
            {sidebarLinks.map(link => (
              <Link key={link.href} href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  (link as any).active
                    ? "bg-luxury-gold-500/15 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-gold-500/10 hover:text-luxury-gold-400"
                )}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* ── Main ── */}
        <main className="flex-1 p-6 min-w-0">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold font-display">
              إدارة <span className="luxury-gradient-text">الصفحة الرئيسية</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              تحكم كامل في جميع مكونات وأقسام الصفحة الرئيسية
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border transition-all",
                  activeTab === tab.id
                    ? "bg-luxury-gold-500/15 border-luxury-gold-500/30 text-luxury-gold-300"
                    : "border-luxury-blue-800/30 text-muted-foreground hover:text-foreground hover:bg-luxury-blue-800/30"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* ═══ Tab: Sections Overview ═══ */}
          {activeTab === "sections" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <p className="text-sm text-muted-foreground mb-2">فعّل أو عطّل الأقسام التي تريد إظهارها في الصفحة الرئيسية</p>

              {([ 
                { key: "hero",         label: "البانر الرئيسي (Hero)",    icon: Layout,       desc: "القسم الرئيسي أعلى الصفحة" },
                { key: "ticker",       label: "الشريط المتحرك",            icon: Megaphone,    desc: "شريط الإعلانات والفائزين" },
                { key: "stats",        label: "إحصائيات",                  icon: TrendingUp,   desc: "أرقام المبيعات والعملاء" },
                { key: "categories",   label: "الفئات",                    icon: Hash,         desc: "بطاقات الفئات الرئيسية" },
                { key: "featured",     label: "المنتجات المميزة",           icon: Star,         desc: "شبكة المنتجات البارزة" },
                { key: "whyUs",        label: "لماذا نحن",                  icon: Shield,       desc: "ميزات المتجر الأربع" },
                { key: "testimonials", label: "آراء العملاء",               icon: MessageSquare,desc: "بطاقات التقييمات" },
                { key: "cta",          label: "دعوة للعمل (CTA)",           icon: Sparkles,     desc: "قسم التشجيع على الشراء" },
              ] as { key: keyof typeof sections; label: string; icon: any; desc: string }[]).map((s, i) => (
                <motion.div
                  key={s.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-2xl border transition-all",
                    sections[s.key]
                      ? "border-luxury-blue-700/40 bg-luxury-blue-950/60"
                      : "border-luxury-blue-800/20 bg-luxury-blue-950/30 opacity-50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center border",
                      sections[s.key]
                        ? "bg-luxury-gold-500/15 border-luxury-gold-500/30"
                        : "bg-luxury-blue-800/20 border-luxury-blue-700/20"
                    )}>
                      <s.icon className={cn("w-5 h-5", sections[s.key] ? "text-luxury-gold-400" : "text-muted-foreground")} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{s.label}</p>
                      <p className="text-xs text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={cn("text-xs font-medium", sections[s.key] ? "text-green-400" : "text-muted-foreground")}>
                      {sections[s.key] ? "مفعّل" : "معطّل"}
                    </span>
                    <button
                      onClick={() => toggleSection(s.key)}
                      className={cn(
                        "relative w-12 h-6 rounded-full border transition-all duration-300",
                        sections[s.key]
                          ? "bg-luxury-gold-500/20 border-luxury-gold-500/40"
                          : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
                      )}
                    >
                      <span className={cn(
                        "absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow",
                        sections[s.key]
                          ? "right-0.5 bg-luxury-gold-400"
                          : "left-0.5 bg-luxury-blue-500"
                      )} />
                    </button>
                    <button
                      onClick={() => setActiveTab(s.key)}
                      className="px-3 py-1.5 text-xs rounded-lg border border-luxury-blue-700/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-500/30 transition-all"
                    >
                      <Edit3 className="w-3 h-3 inline ml-1" />
                      تعديل
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* ═══ Tab: Hero ═══ */}
          {activeTab === "hero" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="البانر الرئيسي" icon={Layout} enabled={sections.hero} onToggle={() => toggleSection("hero")} defaultOpen>

                {/* Badge */}
                <Field label="نص الشارة" value={hero.badge} onChange={(v: string) => updateHero("badge", v)} placeholder="Premium Luxury Collection 2024" />

                {/* Headlines */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان (السطر 1)" value={hero.headline1} onChange={(v: string) => updateHero("headline1", v)} />
                  <Field label="العنوان (السطر 2 - ملوّن)" value={hero.headline2} onChange={(v: string) => updateHero("headline2", v)} />
                </div>

                {/* Description */}
                <Field label="النص التوضيحي" value={hero.description} onChange={(v: string) => updateHero("description", v)} rows={3} />

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="نص الزر الأول" value={hero.btn1Text} onChange={(v: string) => updateHero("btn1Text", v)} />
                  <Field label="رابط الزر الأول" value={hero.btn1Href} onChange={(v: string) => updateHero("btn1Href", v)} />
                  <Field label="نص الزر الثاني" value={hero.btn2Text} onChange={(v: string) => updateHero("btn2Text", v)} />
                  <Field label="رابط الزر الثاني" value={hero.btn2Href} onChange={(v: string) => updateHero("btn2Href", v)} />
                </div>

                {/* Stats */}
                <div className="pt-2 border-t border-luxury-blue-800/30">
                  <p className="text-xs font-semibold text-luxury-gold-400 mb-3 uppercase tracking-wider">الإحصائيات الثلاث</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { vk: "stat1Value", lk: "stat1Label" },
                      { vk: "stat2Value", lk: "stat2Label" },
                      { vk: "stat3Value", lk: "stat3Label" },
                    ].map(({ vk, lk }, i) => (
                      <div key={i} className="space-y-2">
                        <Field label={`رقم ${i+1}`} value={hero[vk]} onChange={(v: string) => updateHero(vk, v)} />
                        <Field label={`تسمية ${i+1}`} value={hero[lk]} onChange={(v: string) => updateHero(lk, v)} />
                      </div>
                    ))}
                  </div>
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Ticker ═══ */}
          {activeTab === "ticker" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="الشريط المتحرك" icon={Megaphone} enabled={sections.ticker} onToggle={() => toggleSection("ticker")} defaultOpen>
                <Field label="سرعة الحركة (ثانية)" value={ticker.speed} onChange={(v: string) => { setTicker(p => ({ ...p, speed: v })); setHasChanges(true) }} type="number" />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">عناصر الشريط</p>
                    <button
                      onClick={() => { setTicker(p => ({ ...p, items: [...p.items, "🎉 عنصر جديد!"] })); setHasChanges(true) }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      إضافة
                    </button>
                  </div>
                  {ticker.items.map((item, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        value={item}
                        onChange={e => {
                          const items = [...ticker.items]
                          items[i] = e.target.value
                          setTicker(p => ({ ...p, items }))
                          setHasChanges(true)
                        }}
                        className="flex-1 px-3 py-2 text-sm rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:ring-1 focus:ring-luxury-gold-500/20 focus:outline-none text-foreground"
                      />
                      <button
                        onClick={() => { setTicker(p => ({ ...p, items: p.items.filter((_, j) => j !== i) })); setHasChanges(true) }}
                        className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 flex items-center justify-center transition-colors"
                      >
                        <X className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Categories ═══ */}
          {activeTab === "categories" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="قسم الفئات" icon={Hash} enabled={sections.categories} onToggle={() => toggleSection("categories")} defaultOpen>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان" value={categoriesSection.title} onChange={(v: string) => updateCategories("title", v)} />
                  <Field label="العنوان الملوّن" value={categoriesSection.titleAlt} onChange={(v: string) => updateCategories("titleAlt", v)} />
                </div>
                <Field label="النص التوضيحي" value={categoriesSection.subtitle} onChange={(v: string) => updateCategories("subtitle", v)} />

                <div className="space-y-3 pt-2 border-t border-luxury-blue-800/30">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-wider">الفئات</p>
                    <button
                      onClick={() => {
                        setCategoriesSection(p => ({ ...p, items: [...p.items, { id: `c${Date.now()}`, name: "فئة جديدة", description: "", color: "from-gray-600 to-gray-400" }] }))
                        setHasChanges(true)
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> إضافة فئة
                    </button>
                  </div>
                  {categoriesSection.items.map((cat, i) => (
                    <RepeaterItem key={cat.id} label={`فئة ${i+1}`} onRemove={() => { setCategoriesSection(p => ({ ...p, items: p.items.filter(c => c.id !== cat.id) })); setHasChanges(true) }}>
                      <Field label="الاسم" value={cat.name} onChange={(v: string) => { const items = [...categoriesSection.items]; items[i] = { ...items[i], name: v }; setCategoriesSection(p => ({ ...p, items })); setHasChanges(true) }} />
                      <Field label="الوصف" value={cat.description} onChange={(v: string) => { const items = [...categoriesSection.items]; items[i] = { ...items[i], description: v }; setCategoriesSection(p => ({ ...p, items })); setHasChanges(true) }} />
                    </RepeaterItem>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Featured ═══ */}
          {activeTab === "featured" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="المنتجات المميزة" icon={Star} enabled={sections.featured} onToggle={() => toggleSection("featured")} defaultOpen>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان" value={featuredSection.title} onChange={(v: string) => updateFeatured("title", v)} />
                  <Field label="العنوان الملوّن" value={featuredSection.titleAlt} onChange={(v: string) => updateFeatured("titleAlt", v)} />
                  <Field label="نص الزر" value={featuredSection.btnText} onChange={(v: string) => updateFeatured("btnText", v)} />
                  <Field label="رابط الزر" value={featuredSection.btnHref} onChange={(v: string) => updateFeatured("btnHref", v)} />
                </div>
                <Field label="النص التوضيحي" value={featuredSection.subtitle} onChange={(v: string) => updateFeatured("subtitle", v)} />

                <div className="space-y-3 pt-2 border-t border-luxury-blue-800/30">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-wider">المنتجات المعروضة</p>
                    <button
                      onClick={() => {
                        setFeaturedSection(p => ({ ...p, products: [...p.products, { id: `p${Date.now()}`, name: "منتج جديد", price: "0", badge: "" }] }))
                        setHasChanges(true)
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> إضافة منتج
                    </button>
                  </div>
                  {featuredSection.products.map((prod, i) => (
                    <RepeaterItem key={prod.id} label={`منتج ${i+1}`} onRemove={() => { setFeaturedSection(p => ({ ...p, products: p.products.filter(x => x.id !== prod.id) })); setHasChanges(true) }}>
                      <Field label="الاسم" value={prod.name} onChange={(v: string) => { const ps = [...featuredSection.products]; ps[i] = { ...ps[i], name: v }; setFeaturedSection(p => ({ ...p, products: ps })); setHasChanges(true) }} />
                      <Field label="السعر ($)" value={prod.price} onChange={(v: string) => { const ps = [...featuredSection.products]; ps[i] = { ...ps[i], price: v }; setFeaturedSection(p => ({ ...p, products: ps })); setHasChanges(true) }} type="number" />
                      <div className="col-span-2">
                        <Field label="الشارة (New / Bestseller)" value={prod.badge} onChange={(v: string) => { const ps = [...featuredSection.products]; ps[i] = { ...ps[i], badge: v }; setFeaturedSection(p => ({ ...p, products: ps })); setHasChanges(true) }} />
                      </div>
                    </RepeaterItem>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Why Us ═══ */}
          {activeTab === "whyUs" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="لماذا تختارنا" icon={Shield} enabled={sections.whyUs} onToggle={() => toggleSection("whyUs")} defaultOpen>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان" value={whyUsSection.title} onChange={(v: string) => updateWhyUs("title", v)} />
                  <Field label="العنوان الملوّن" value={whyUsSection.titleAlt} onChange={(v: string) => updateWhyUs("titleAlt", v)} />
                </div>
                <Field label="النص التوضيحي" value={whyUsSection.subtitle} onChange={(v: string) => updateWhyUs("subtitle", v)} />

                <div className="space-y-3 pt-2 border-t border-luxury-blue-800/30">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-wider">الميزات</p>
                    <button
                      onClick={() => { setWhyUsSection(p => ({ ...p, features: [...p.features, { id: `f${Date.now()}`, title: "ميزة جديدة", desc: "", icon: "Star" }] })); setHasChanges(true) }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> إضافة ميزة
                    </button>
                  </div>
                  {whyUsSection.features.map((feat, i) => (
                    <RepeaterItem key={feat.id} label={`ميزة ${i+1}`} onRemove={() => { setWhyUsSection(p => ({ ...p, features: p.features.filter(x => x.id !== feat.id) })); setHasChanges(true) }}>
                      <Field label="العنوان" value={feat.title} onChange={(v: string) => { const fs = [...whyUsSection.features]; fs[i] = { ...fs[i], title: v }; setWhyUsSection(p => ({ ...p, features: fs })); setHasChanges(true) }} />
                      <Field label="الأيقونة" value={feat.icon} onChange={(v: string) => { const fs = [...whyUsSection.features]; fs[i] = { ...fs[i], icon: v }; setWhyUsSection(p => ({ ...p, features: fs })); setHasChanges(true) }} placeholder="Shield / Truck / Clock ..." />
                      <div className="col-span-2">
                        <Field label="الوصف" value={feat.desc} onChange={(v: string) => { const fs = [...whyUsSection.features]; fs[i] = { ...fs[i], desc: v }; setWhyUsSection(p => ({ ...p, features: fs })); setHasChanges(true) }} />
                      </div>
                    </RepeaterItem>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Testimonials ═══ */}
          {activeTab === "testimonials" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="آراء العملاء" icon={MessageSquare} enabled={sections.testimonials} onToggle={() => toggleSection("testimonials")} defaultOpen>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان" value={testimonialsSection.title} onChange={(v: string) => updateTestimonials("title", v)} />
                  <Field label="العنوان الملوّن" value={testimonialsSection.titleAlt} onChange={(v: string) => updateTestimonials("titleAlt", v)} />
                </div>
                <Field label="النص التوضيحي" value={testimonialsSection.subtitle} onChange={(v: string) => updateTestimonials("subtitle", v)} />

                <div className="space-y-3 pt-2 border-t border-luxury-blue-800/30">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-wider">التقييمات</p>
                    <button
                      onClick={() => { setTestimonialsSection(p => ({ ...p, items: [...p.items, { id: `t${Date.now()}`, name: "عميل جديد", rating: "5", comment: "", product: "" }] })); setHasChanges(true) }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> إضافة تقييم
                    </button>
                  </div>
                  {testimonialsSection.items.map((item, i) => (
                    <RepeaterItem key={item.id} label={`تقييم ${i+1}`} onRemove={() => { setTestimonialsSection(p => ({ ...p, items: p.items.filter(x => x.id !== item.id) })); setHasChanges(true) }}>
                      <Field label="الاسم" value={item.name} onChange={(v: string) => { const items = [...testimonialsSection.items]; items[i] = { ...items[i], name: v }; setTestimonialsSection(p => ({ ...p, items })); setHasChanges(true) }} />
                      <Field label="التقييم (1-5)" value={item.rating} onChange={(v: string) => { const items = [...testimonialsSection.items]; items[i] = { ...items[i], rating: v }; setTestimonialsSection(p => ({ ...p, items })); setHasChanges(true) }} type="number" />
                      <div className="col-span-2">
                        <Field label="التعليق" value={item.comment} onChange={(v: string) => { const items = [...testimonialsSection.items]; items[i] = { ...items[i], comment: v }; setTestimonialsSection(p => ({ ...p, items })); setHasChanges(true) }} rows={2} />
                      </div>
                      <div className="col-span-2">
                        <Field label="المنتج" value={item.product} onChange={(v: string) => { const items = [...testimonialsSection.items]; items[i] = { ...items[i], product: v }; setTestimonialsSection(p => ({ ...p, items })); setHasChanges(true) }} />
                      </div>
                    </RepeaterItem>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: CTA ═══ */}
          {activeTab === "cta" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="قسم دعوة العمل" icon={Sparkles} enabled={sections.cta} onToggle={() => toggleSection("cta")} defaultOpen>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="العنوان" value={ctaSection.title} onChange={(v: string) => updateCta("title", v)} />
                  <Field label="العنوان الملوّن" value={ctaSection.titleAlt} onChange={(v: string) => updateCta("titleAlt", v)} />
                  <Field label="نص الزر" value={ctaSection.btnText} onChange={(v: string) => updateCta("btnText", v)} />
                  <Field label="رابط الزر" value={ctaSection.btnHref} onChange={(v: string) => updateCta("btnHref", v)} />
                </div>
                <Field label="النص الوصفي" value={ctaSection.body} onChange={(v: string) => updateCta("body", v)} rows={3} />
              </SectionCard>
            </motion.div>
          )}

          {/* ═══ Tab: Stats ═══ */}
          {activeTab === "stats" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <SectionCard title="شريط الإحصائيات" icon={TrendingUp} enabled={sections.stats} onToggle={() => toggleSection("stats")} defaultOpen>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-luxury-gold-400 uppercase tracking-wider">الإحصائيات</p>
                    <button
                      onClick={() => { setStatsSection(p => ({ ...p, items: [...p.items, { id: `s${Date.now()}`, value: "0", label: "إحصائية جديدة", change: "+0%" }] })); setHasChanges(true) }}
                      className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400 hover:bg-luxury-gold-500/20 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> إضافة
                    </button>
                  </div>
                  {statsSection.items.map((item, i) => (
                    <RepeaterItem key={item.id} label={`إحصائية ${i+1}`} onRemove={() => { setStatsSection(p => ({ ...p, items: p.items.filter(x => x.id !== item.id) })); setHasChanges(true) }}>
                      <Field label="القيمة" value={item.value} onChange={(v: string) => { const items = [...statsSection.items]; items[i] = { ...items[i], value: v }; setStatsSection(p => ({ ...p, items })); setHasChanges(true) }} />
                      <Field label="التسمية" value={item.label} onChange={(v: string) => { const items = [...statsSection.items]; items[i] = { ...items[i], label: v }; setStatsSection(p => ({ ...p, items })); setHasChanges(true) }} />
                      <div className="col-span-2">
                        <Field label="نسبة التغيير" value={item.change} onChange={(v: string) => { const items = [...statsSection.items]; items[i] = { ...items[i], change: v }; setStatsSection(p => ({ ...p, items })); setHasChanges(true) }} placeholder="+12.5%" />
                      </div>
                    </RepeaterItem>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}

          {/* Bottom save bar */}
          {hasChanges && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-2xl bg-luxury-blue-950/95 backdrop-blur-xl border border-luxury-gold-500/20 shadow-2xl shadow-luxury-gold-500/10"
            >
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-sm text-muted-foreground">لديك تغييرات غير محفوظة</span>
              <button onClick={handleReset} className="px-4 py-1.5 text-sm rounded-xl border border-luxury-blue-700/40 text-muted-foreground hover:text-foreground transition-colors">
                إلغاء
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-5 py-1.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-luxury-gold-500 to-luxury-gold-600 text-white shadow-lg shadow-luxury-gold-500/25 hover:shadow-luxury-gold-500/40 transition-all disabled:opacity-50"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isSaving ? "جاري الحفظ..." : "حفظ"}
              </button>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}
