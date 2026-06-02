"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, Home, Save, RotateCcw, CreditCard, Check,
  AlertCircle, CheckCircle2, X, Loader2, Eye, EyeOff,
  Copy, ExternalLink, Wallet, Bitcoin, DollarSign, Shield,
  ChevronDown, ChevronUp, Globe, Key, Hash, Layers,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Sidebar ───────────────────────────────────────────────────────────────────
const sidebarLinks = [
  { href: "/admin",          icon: LayoutDashboard, label: "Overview"  },
  { href: "/admin/products", icon: Package,         label: "Products"  },
  { href: "/admin/orders",   icon: ShoppingBag,     label: "Orders"    },
  { href: "/admin/categories",icon: BarChart3,      label: "Categories"},
  { href: "/admin/homepage", icon: Home,            label: "Homepage"  },
  { href: "/admin/payments", icon: CreditCard,      label: "Payments", active: true },
  { href: "/admin/settings", icon: Settings,        label: "Settings"  },
]

// ─── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ message, type, onClose }: any) => {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t) }, [onClose])
  const styles: any = {
    success: "border-green-500/30 bg-green-500/10 text-green-300",
    error:   "border-red-500/30 bg-red-500/10 text-red-300",
    info:    "border-luxury-gold-500/30 bg-luxury-gold-500/10 text-luxury-gold-300",
  }
  const icons: any = {
    success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    error:   <AlertCircle  className="w-5 h-5 text-red-400" />,
    info:    <Check        className="w-5 h-5 text-luxury-gold-400" />,
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: -40, x: "-50%" }}
      animate={{ opacity: 1, y: 0,   x: "-50%" }}
      exit={{   opacity: 0, y: -40, x: "-50%" }}
      className={cn("fixed top-20 left-1/2 z-[70] flex items-center gap-3 px-6 py-3 rounded-xl border shadow-2xl backdrop-blur-xl", styles[type])}
    >
      {icons[type]}
      <span className="font-medium text-sm">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-70"><X className="w-4 h-4" /></button>
    </motion.div>
  )
}

// ─── SecretInput ───────────────────────────────────────────────────────────────
const SecretInput = ({ label, value, onChange, placeholder = "sk_live_..." }: any) => {
  const [show, setShow] = useState(false)
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
      <div className="relative flex items-center">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 pr-20 text-sm rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:ring-1 focus:ring-luxury-gold-500/20 focus:outline-none text-foreground placeholder:text-muted-foreground/40 font-mono"
        />
        <div className="absolute left-2 flex gap-1">
          <button type="button" onClick={() => setShow(!show)}
            className="p-1.5 rounded-lg hover:bg-luxury-blue-700/40 text-muted-foreground hover:text-luxury-gold-400 transition-colors">
            {show ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button type="button" onClick={copy}
            className="p-1.5 rounded-lg hover:bg-luxury-blue-700/40 text-muted-foreground hover:text-luxury-gold-400 transition-colors">
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Field ─────────────────────────────────────────────────────────────────────
const Field = ({ label, value, onChange, placeholder = "", type = "text", hint = "" }: any) => (
  <div className="space-y-1.5">
    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:ring-1 focus:ring-luxury-gold-500/20 focus:outline-none text-foreground placeholder:text-muted-foreground/40"
    />
    {hint && <p className="text-xs text-muted-foreground/60">{hint}</p>}
  </div>
)

// ─── PaymentCard ───────────────────────────────────────────────────────────────
const PaymentCard = ({ id, name, logo, color, enabled, onToggle, testMode, onTestMode, children, badge = "" }: any) => {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      layout
      className={cn(
        "rounded-2xl border transition-all duration-300 overflow-hidden",
        enabled
          ? "border-luxury-blue-700/50 bg-luxury-blue-950/70"
          : "border-luxury-blue-800/20 bg-luxury-blue-950/30"
      )}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-4">
          {/* Logo circle */}
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold border transition-all",
            enabled ? `${color} border-transparent` : "bg-luxury-blue-900/40 border-luxury-blue-800/30 grayscale opacity-40"
          )}>
            {logo}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">{name}</span>
              {badge && (
                <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-luxury-gold-500/15 border border-luxury-gold-500/25 text-luxury-gold-400">
                  {badge}
                </span>
              )}
              {enabled && testMode && (
                <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-yellow-500/15 border border-yellow-500/25 text-yellow-400">
                  TEST MODE
                </span>
              )}
            </div>
            <p className={cn("text-xs mt-0.5", enabled ? "text-green-400" : "text-muted-foreground")}>
              {enabled ? "مفعّل" : "معطّل"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Toggle */}
          <button
            onClick={onToggle}
            className={cn(
              "relative w-12 h-6 rounded-full border transition-all duration-300",
              enabled ? "bg-luxury-gold-500/20 border-luxury-gold-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
            )}
          >
            <span className={cn(
              "absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow-sm",
              enabled ? "left-[26px] bg-luxury-gold-400" : "left-0.5 bg-luxury-blue-500"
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

      {/* Card Body */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{   height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-luxury-blue-800/30 pt-4 space-y-4">
              {/* Test/Live mode toggle (for gateway providers) */}
              {onTestMode && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/30">
                  <div>
                    <p className="text-xs font-semibold text-foreground">وضع الاختبار (Sandbox)</p>
                    <p className="text-xs text-muted-foreground mt-0.5">استخدم بيانات اختبارية بدون معاملات حقيقية</p>
                  </div>
                  <button
                    onClick={onTestMode}
                    className={cn(
                      "relative w-12 h-6 rounded-full border transition-all duration-300",
                      testMode ? "bg-yellow-500/20 border-yellow-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow-sm",
                      testMode ? "left-[26px] bg-yellow-400" : "left-0.5 bg-luxury-blue-500"
                    )} />
                  </button>
                </div>
              )}
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Select ────────────────────────────────────────────────────────────────────
const Select = ({ label, value, onChange, options }: any) => (
  <div className="space-y-1.5">
    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full px-3 py-2 text-sm rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/40 focus:border-luxury-gold-500/40 focus:outline-none text-foreground"
    >
      {options.map((o: any) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
)

// ══════════════════════════════════════════════════════════════════════════════
export default function AdminPaymentsPage() {
  const pathname  = usePathname()
  const [isSaving, setIsSaving]   = useState(false)
  const [hasChanges, setHasChanges] = useState(false)
  const [toast, setToast]         = useState<any>(null)

  const showToast = (message: string, type = "info") => setToast({ message, type })
  const dirty = () => setHasChanges(true)

  // ── Card / Credit Card ──────────────────────────────────────────────────────
  const [card, setCard] = useState({
    enabled:  true,
    testMode: false,
    provider: "stripe",         // stripe | paymob | tap
    webhookSecret: "",
    // shown per provider
    stripePublishable: "pk_live_",
    stripeSecret:      "sk_live_",
    stripeWebhook:     "whsec_",
    paymobApiKey:      "",
    paymobIframeId:    "",
    paymobIntegration: "",
    tapPublicKey:      "",
    tapSecretKey:      "",
    currency:          "USD",
    minAmount:         "1",
    maxAmount:         "50000",
    fee:               "2.9",
    feeFixed:          "0.30",
  })

  // ── Stripe ──────────────────────────────────────────────────────────────────
  const [stripe, setStripe] = useState({
    enabled:     true,
    testMode:    false,
    publishable: "pk_live_",
    secret:      "sk_live_",
    webhook:     "whsec_",
    currency:    "USD",
    minAmount:   "1",
    maxAmount:   "50000",
    fee:         "2.9",
    feeFixed:    "0.30",
  })

  // ── Lemon Squeezy ───────────────────────────────────────────────────────────
  const [lemon, setLemon] = useState({
    enabled:    false,
    testMode:   false,
    apiKey:     "",
    storeId:    "",
    webhookSecret: "",
    variantId:  "",
    currency:   "USD",
    fee:        "5",
  })

  // ── PayPal ──────────────────────────────────────────────────────────────────
  const [paypal, setPaypal] = useState({
    enabled:      false,
    testMode:     true,
    clientId:     "",
    clientSecret: "",
    webhookId:    "",
    currency:     "USD",
    minAmount:    "1",
    maxAmount:    "10000",
    fee:          "3.49",
    feeFixed:     "0.49",
  })

  // ── Crypto ──────────────────────────────────────────────────────────────────
  const [crypto, setCrypto] = useState({
    enabled:          false,
    // USDT TRC20
    usdtEnabled:      true,
    usdtAddress:      "",
    usdtNetwork:      "TRC20",
    usdtConfirmations:"6",
    usdtMinAmount:    "10",
    // BTC
    btcEnabled:       true,
    btcAddress:       "",
    btcConfirmations: "3",
    btcMinAmount:     "0.001",
    // General
    autoConfirm:      false,
    explorerUrl:      "https://tronscan.org/#/transaction/",
    btcExplorerUrl:   "https://blockstream.info/tx/",
    confirmationMsg:  "سيتم تأكيد دفعتك خلال 10-30 دقيقة بعد التحقق من الشبكة.",
  })

  // ── General ─────────────────────────────────────────────────────────────────
  const [general, setGeneral] = useState({
    defaultCurrency:    "USD",
    showFees:           true,
    requireBillingAddr: false,
    refundPolicy:       "7days",
    invoicePrefix:      "INV-",
    thankYouMsg:        "شكراً لك! تم استلام دفعتك بنجاح.",
  })

  // ── Save ────────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 1500))
    setIsSaving(false)
    setHasChanges(false)
    showToast("تم حفظ إعدادات الدفع بنجاح!", "success")
  }

  const handleReset = () => {
    if (hasChanges && !window.confirm("هل أنت متأكد؟ سيتم فقدان جميع التغييرات.")) return
    setHasChanges(false)
    showToast("تمت إعادة التعيين", "info")
  }

  const currencies = [
    { value: "USD", label: "USD — دولار أمريكي" },
    { value: "EUR", label: "EUR — يورو" },
    { value: "GBP", label: "GBP — جنيه إسترليني" },
    { value: "SAR", label: "SAR — ريال سعودي" },
    { value: "AED", label: "AED — درهم إماراتي" },
    { value: "KWD", label: "KWD — دينار كويتي" },
  ]

  // ── Active providers count ───────────────────────────────────────────────────
  const activeCount = [stripe.enabled, lemon.enabled, paypal.enabled, crypto.enabled].filter(Boolean).length

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* Header */}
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
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                تغييرات غير محفوظة
              </motion.div>
            )}
            <button onClick={handleReset} disabled={!hasChanges}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border border-luxury-blue-700/40 text-muted-foreground hover:text-foreground hover:bg-luxury-blue-800/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
              <RotateCcw className="w-4 h-4" /> إعادة تعيين
            </button>
            <button onClick={handleSave} disabled={isSaving || !hasChanges}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-luxury-gold-500 to-luxury-gold-600 text-white shadow-lg shadow-luxury-gold-500/25 hover:shadow-luxury-gold-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {isSaving ? "جاري الحفظ..." : "حفظ التغييرات"}
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-luxury-blue-950 border-l border-luxury-blue-800/30 hidden lg:block">
          <nav className="p-4 space-y-1">
            {sidebarLinks.map(link => (
              <Link key={link.href} href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  (link as any).active
                    ? "bg-luxury-gold-500/15 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-gold-500/10 hover:text-luxury-gold-400"
                )}>
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 max-w-4xl">
          {/* Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold font-display">
              إدارة <span className="luxury-gradient-text">وسائل الدفع</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              تفعيل وإعداد جميع بوابات الدفع المتاحة في المتجر
              <span className="mr-3 px-2 py-0.5 rounded-full text-xs bg-luxury-gold-500/10 border border-luxury-gold-500/20 text-luxury-gold-400">
                {activeCount} مفعّل
              </span>
            </p>
          </div>

          <div className="space-y-4">

            {/* ══ STRIPE ══════════════════════════════════════════════════════ */}
            <PaymentCard
              id="stripe"
              name="Stripe"
              logo="💳"
              color="bg-[#635BFF]/20 border-[#635BFF]/30 text-[#635BFF]"
              enabled={stripe.enabled}
              onToggle={() => { setStripe(p => ({ ...p, enabled: !p.enabled })); dirty() }}
              testMode={stripe.testMode}
              onTestMode={() => { setStripe(p => ({ ...p, testMode: !p.testMode })); dirty() }}
              badge="موصى به"
            >
              <div className="grid grid-cols-2 gap-3">
                <SecretInput label="Publishable Key" value={stripe.publishable}
                  onChange={(v: string) => { setStripe(p => ({ ...p, publishable: v })); dirty() }}
                  placeholder="pk_live_..." />
                <SecretInput label="Secret Key" value={stripe.secret}
                  onChange={(v: string) => { setStripe(p => ({ ...p, secret: v })); dirty() }}
                  placeholder="sk_live_..." />
              </div>
              <SecretInput label="Webhook Secret" value={stripe.webhook}
                onChange={(v: string) => { setStripe(p => ({ ...p, webhook: v })); dirty() }}
                placeholder="whsec_..." />
              <div className="grid grid-cols-2 gap-3">
                <Select label="العملة الافتراضية" value={stripe.currency} onChange={(v: string) => { setStripe(p => ({ ...p, currency: v })); dirty() }} options={currencies} />
                <Field label="رسوم % (Fee)" value={stripe.fee} onChange={(v: string) => { setStripe(p => ({ ...p, fee: v })); dirty() }} type="number" placeholder="2.9" />
                <Field label="الحد الأدنى للدفع" value={stripe.minAmount} onChange={(v: string) => { setStripe(p => ({ ...p, minAmount: v })); dirty() }} type="number" />
                <Field label="الحد الأقصى للدفع" value={stripe.maxAmount} onChange={(v: string) => { setStripe(p => ({ ...p, maxAmount: v })); dirty() }} type="number" />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#635BFF]/5 border border-[#635BFF]/15 text-xs text-muted-foreground">
                <ExternalLink className="w-3.5 h-3.5 text-[#635BFF]" />
                <span>Webhook URL: </span>
                <code className="text-[#635BFF]">https://yourstore.com/api/webhooks/stripe</code>
              </div>
            </PaymentCard>

            {/* ══ LEMON SQUEEZY ═══════════════════════════════════════════════ */}
            <PaymentCard
              id="lemon"
              name="Lemon Squeezy"
              logo="🍋"
              color="bg-[#FFD700]/20 border-[#FFD700]/30 text-yellow-400"
              enabled={lemon.enabled}
              onToggle={() => { setLemon(p => ({ ...p, enabled: !p.enabled })); dirty() }}
              testMode={lemon.testMode}
              onTestMode={() => { setLemon(p => ({ ...p, testMode: !p.testMode })); dirty() }}
            >
              <div className="grid grid-cols-2 gap-3">
                <SecretInput label="API Key" value={lemon.apiKey}
                  onChange={(v: string) => { setLemon(p => ({ ...p, apiKey: v })); dirty() }}
                  placeholder="eyJ0eXAiOiJKV1Qi..." />
                <Field label="Store ID" value={lemon.storeId}
                  onChange={(v: string) => { setLemon(p => ({ ...p, storeId: v })); dirty() }}
                  placeholder="12345" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <SecretInput label="Webhook Secret" value={lemon.webhookSecret}
                  onChange={(v: string) => { setLemon(p => ({ ...p, webhookSecret: v })); dirty() }}
                  placeholder="wh_secret_..." />
                <Field label="Variant ID (اختياري)" value={lemon.variantId}
                  onChange={(v: string) => { setLemon(p => ({ ...p, variantId: v })); dirty() }}
                  placeholder="67890" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Select label="العملة" value={lemon.currency} onChange={(v: string) => { setLemon(p => ({ ...p, currency: v })); dirty() }} options={currencies} />
                <Field label="رسوم % (Fee)" value={lemon.fee} onChange={(v: string) => { setLemon(p => ({ ...p, fee: v })); dirty() }} type="number" placeholder="5" />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/15 text-xs text-muted-foreground">
                <ExternalLink className="w-3.5 h-3.5 text-yellow-400" />
                <span>Webhook URL: </span>
                <code className="text-yellow-400">https://yourstore.com/api/webhooks/lemon</code>
              </div>
            </PaymentCard>

            {/* ══ PAYPAL ═══════════════════════════════════════════════════════ */}
            <PaymentCard
              id="paypal"
              name="PayPal"
              logo="🅿️"
              color="bg-[#003087]/20 border-[#003087]/30 text-blue-400"
              enabled={paypal.enabled}
              onToggle={() => { setPaypal(p => ({ ...p, enabled: !p.enabled })); dirty() }}
              testMode={paypal.testMode}
              onTestMode={() => { setPaypal(p => ({ ...p, testMode: !p.testMode })); dirty() }}
            >
              <div className="grid grid-cols-2 gap-3">
                <SecretInput label="Client ID" value={paypal.clientId}
                  onChange={(v: string) => { setPaypal(p => ({ ...p, clientId: v })); dirty() }}
                  placeholder="AaBbCcDd..." />
                <SecretInput label="Client Secret" value={paypal.clientSecret}
                  onChange={(v: string) => { setPaypal(p => ({ ...p, clientSecret: v })); dirty() }}
                  placeholder="EeFfGgHh..." />
              </div>
              <Field label="Webhook ID" value={paypal.webhookId}
                onChange={(v: string) => { setPaypal(p => ({ ...p, webhookId: v })); dirty() }}
                placeholder="WH-XXXX-YYYY-ZZZZ" />
              <div className="grid grid-cols-2 gap-3">
                <Select label="العملة" value={paypal.currency} onChange={(v: string) => { setPaypal(p => ({ ...p, currency: v })); dirty() }} options={currencies} />
                <Field label="رسوم %" value={paypal.fee} onChange={(v: string) => { setPaypal(p => ({ ...p, fee: v })); dirty() }} type="number" />
                <Field label="الحد الأدنى" value={paypal.minAmount} onChange={(v: string) => { setPaypal(p => ({ ...p, minAmount: v })); dirty() }} type="number" />
                <Field label="الحد الأقصى" value={paypal.maxAmount} onChange={(v: string) => { setPaypal(p => ({ ...p, maxAmount: v })); dirty() }} type="number" />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-500/5 border border-blue-500/15 text-xs text-muted-foreground">
                <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                <span>Return URL: </span>
                <code className="text-blue-400">https://yourstore.com/api/webhooks/paypal</code>
              </div>
            </PaymentCard>

            {/* ══ CRYPTO ═══════════════════════════════════════════════════════ */}
            <PaymentCard
              id="crypto"
              name="Crypto"
              logo="₿"
              color="bg-orange-500/15 border-orange-500/25 text-orange-400"
              enabled={crypto.enabled}
              onToggle={() => { setCrypto(p => ({ ...p, enabled: !p.enabled })); dirty() }}
            >
              {/* ── USDT TRC20 ── */}
              <div className="rounded-xl border border-luxury-blue-700/30 bg-luxury-blue-900/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-green-400">USDT</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-green-500/10 border border-green-500/20 text-green-400">TRC20</span>
                    <span className="text-xs text-muted-foreground">Tron Network</span>
                  </div>
                  <button
                    onClick={() => { setCrypto(p => ({ ...p, usdtEnabled: !p.usdtEnabled })); dirty() }}
                    className={cn(
                      "relative w-10 h-5 rounded-full border transition-all duration-300",
                      crypto.usdtEnabled ? "bg-green-500/20 border-green-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                      crypto.usdtEnabled ? "left-[22px] bg-green-400" : "left-0.5 bg-luxury-blue-500"
                    )} />
                  </button>
                </div>
                <Field label="عنوان المحفظة (USDT TRC20)" value={crypto.usdtAddress}
                  onChange={(v: string) => { setCrypto(p => ({ ...p, usdtAddress: v })); dirty() }}
                  placeholder="T..." hint="عنوان يبدأ بـ T على شبكة Tron" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="عدد التأكيدات المطلوبة" value={crypto.usdtConfirmations}
                    onChange={(v: string) => { setCrypto(p => ({ ...p, usdtConfirmations: v })); dirty() }}
                    type="number" placeholder="6" />
                  <Field label="الحد الأدنى للدفع (USDT)" value={crypto.usdtMinAmount}
                    onChange={(v: string) => { setCrypto(p => ({ ...p, usdtMinAmount: v })); dirty() }}
                    type="number" placeholder="10" />
                </div>
                <Field label="رابط Explorer للتحقق" value={crypto.explorerUrl}
                  onChange={(v: string) => { setCrypto(p => ({ ...p, explorerUrl: v })); dirty() }}
                  placeholder="https://tronscan.org/#/transaction/" />
              </div>

              {/* ── BTC ── */}
              <div className="rounded-xl border border-luxury-blue-700/30 bg-luxury-blue-900/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-orange-400">BTC</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400">Bitcoin</span>
                    <span className="text-xs text-muted-foreground">Bitcoin Network</span>
                  </div>
                  <button
                    onClick={() => { setCrypto(p => ({ ...p, btcEnabled: !p.btcEnabled })); dirty() }}
                    className={cn(
                      "relative w-10 h-5 rounded-full border transition-all duration-300",
                      crypto.btcEnabled ? "bg-orange-500/20 border-orange-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                      crypto.btcEnabled ? "left-[22px] bg-orange-400" : "left-0.5 bg-luxury-blue-500"
                    )} />
                  </button>
                </div>
                <Field label="عنوان المحفظة (BTC)" value={crypto.btcAddress}
                  onChange={(v: string) => { setCrypto(p => ({ ...p, btcAddress: v })); dirty() }}
                  placeholder="bc1q..." hint="عنوان Bitcoin — يدعم Legacy و SegWit و Bech32" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="عدد التأكيدات المطلوبة" value={crypto.btcConfirmations}
                    onChange={(v: string) => { setCrypto(p => ({ ...p, btcConfirmations: v })); dirty() }}
                    type="number" placeholder="3" />
                  <Field label="الحد الأدنى للدفع (BTC)" value={crypto.btcMinAmount}
                    onChange={(v: string) => { setCrypto(p => ({ ...p, btcMinAmount: v })); dirty() }}
                    type="number" placeholder="0.001" />
                </div>
                <Field label="رابط Explorer للتحقق" value={crypto.btcExplorerUrl}
                  onChange={(v: string) => { setCrypto(p => ({ ...p, btcExplorerUrl: v })); dirty() }}
                  placeholder="https://blockstream.info/tx/" />
              </div>

              {/* Auto confirm */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/30">
                <div>
                  <p className="text-xs font-semibold text-foreground">تأكيد تلقائي</p>
                  <p className="text-xs text-muted-foreground mt-0.5">تأكيد الطلب فوراً بعد الإرسال (غير موصى به)</p>
                </div>
                <button
                  onClick={() => { setCrypto(p => ({ ...p, autoConfirm: !p.autoConfirm })); dirty() }}
                  className={cn(
                    "relative w-12 h-6 rounded-full border transition-all duration-300",
                    crypto.autoConfirm ? "bg-red-500/20 border-red-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30"
                  )}
                >
                  <span className={cn(
                    "absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 shadow-sm",
                    crypto.autoConfirm ? "left-[26px] bg-red-400" : "left-0.5 bg-luxury-blue-500"
                  )} />
                </button>
              </div>

              <Field label="رسالة التأكيد للعميل" value={crypto.confirmationMsg}
                onChange={(v: string) => { setCrypto(p => ({ ...p, confirmationMsg: v })); dirty() }}
                placeholder="سيتم تأكيد دفعتك خلال..." />
            </PaymentCard>

            {/* ══ GENERAL SETTINGS ════════════════════════════════════════════ */}
            <div className="rounded-2xl border border-luxury-blue-700/40 bg-luxury-blue-950/60 p-5 space-y-4">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-luxury-gold-500/15 border border-luxury-gold-500/30 flex items-center justify-center">
                  <Settings className="w-4 h-4 text-luxury-gold-400" />
                </div>
                <div>
                  <p className="font-semibold text-sm">إعدادات عامة للدفع</p>
                  <p className="text-xs text-muted-foreground">تسري على جميع بوابات الدفع</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Select label="العملة الافتراضية للمتجر" value={general.defaultCurrency}
                  onChange={(v: string) => { setGeneral(p => ({ ...p, defaultCurrency: v })); dirty() }}
                  options={currencies} />
                <Select label="سياسة الاسترداد" value={general.refundPolicy}
                  onChange={(v: string) => { setGeneral(p => ({ ...p, refundPolicy: v })); dirty() }}
                  options={[
                    { value: "no-refund",   label: "لا استرداد" },
                    { value: "3days",       label: "خلال 3 أيام" },
                    { value: "7days",       label: "خلال 7 أيام" },
                    { value: "14days",      label: "خلال 14 يوم" },
                    { value: "30days",      label: "خلال 30 يوم" },
                  ]} />
                <Field label="بادئة الفاتورة" value={general.invoicePrefix}
                  onChange={(v: string) => { setGeneral(p => ({ ...p, invoicePrefix: v })); dirty() }}
                  placeholder="INV-" />
              </div>

              <Field label="رسالة الشكر بعد الدفع" value={general.thankYouMsg}
                onChange={(v: string) => { setGeneral(p => ({ ...p, thankYouMsg: v })); dirty() }}
                placeholder="شكراً لك! تم استلام دفعتك بنجاح." />

              <div className="grid grid-cols-2 gap-3">
                {/* Show fees toggle */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/30">
                  <div>
                    <p className="text-xs font-semibold">إظهار الرسوم للعميل</p>
                    <p className="text-xs text-muted-foreground mt-0.5">عرض رسوم البوابة عند الدفع</p>
                  </div>
                  <button onClick={() => { setGeneral(p => ({ ...p, showFees: !p.showFees })); dirty() }}
                    className={cn("relative w-10 h-5 rounded-full border transition-all duration-300",
                      general.showFees ? "bg-luxury-gold-500/20 border-luxury-gold-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30")}>
                    <span className={cn("absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                      general.showFees ? "left-[22px] bg-luxury-gold-400" : "left-0.5 bg-luxury-blue-500")} />
                  </button>
                </div>
                {/* Billing address toggle */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-luxury-blue-900/40 border border-luxury-blue-700/30">
                  <div>
                    <p className="text-xs font-semibold">طلب عنوان الفوترة</p>
                    <p className="text-xs text-muted-foreground mt-0.5">إلزامي عند إتمام الدفع</p>
                  </div>
                  <button onClick={() => { setGeneral(p => ({ ...p, requireBillingAddr: !p.requireBillingAddr })); dirty() }}
                    className={cn("relative w-10 h-5 rounded-full border transition-all duration-300",
                      general.requireBillingAddr ? "bg-luxury-gold-500/20 border-luxury-gold-500/40" : "bg-luxury-blue-800/40 border-luxury-blue-700/30")}>
                    <span className={cn("absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                      general.requireBillingAddr ? "left-[22px] bg-luxury-gold-400" : "left-0.5 bg-luxury-blue-500")} />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom floating save bar */}
          <AnimatePresence>
            {hasChanges && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-2xl bg-luxury-blue-950/95 backdrop-blur-xl border border-luxury-gold-500/20 shadow-2xl shadow-luxury-gold-500/10"
              >
                <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-sm text-muted-foreground">لديك تغييرات غير محفوظة</span>
                <button onClick={handleReset} className="px-4 py-1.5 text-sm rounded-xl border border-luxury-blue-700/40 text-muted-foreground hover:text-foreground transition-colors">إلغاء</button>
                <button onClick={handleSave} disabled={isSaving}
                  className="flex items-center gap-2 px-5 py-1.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-luxury-gold-500 to-luxury-gold-600 text-white shadow-lg shadow-luxury-gold-500/25 transition-all disabled:opacity-50">
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {isSaving ? "جاري الحفظ..." : "حفظ"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
