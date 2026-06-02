"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, ShoppingBag, Package, Settings, BarChart3,
  Crown, LogOut, ChevronRight, Save, RotateCcw, Upload, X,
  Check, AlertCircle, Globe, Palette, Mail, Phone, MapPin,
  FileText, ImageIcon, Type, Link2, Hash, Eye, Smartphone,
  CheckCircle2, Trash2, Loader2, Home
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Orders" },
  { href: "/admin/categories", icon: BarChart3, label: "Categories" },
  { href: "/admin/homepage", icon: Home, label: "Homepage" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

// ====== TOAST COMPONENT ======
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    error: <AlertCircle className="w-5 h-5 text-red-400" />,
    info: <Check className="w-5 h-5 text-blue-400" />,
  }

  const colors = {
    success: "border-green-500/30 bg-green-500/10 text-green-400",
    error: "border-red-500/30 bg-red-500/10 text-red-400",
    info: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, x: "-50%" }}
      animate={{ opacity: 1, y: 0, x: "-50%" }}
      exit={{ opacity: 0, y: -50, x: "-50%" }}
      className={cn(
        "fixed top-24 left-1/2 z-[60] flex items-center gap-3 px-6 py-4 rounded-xl border shadow-2xl backdrop-blur-xl",
        colors[type] || colors.info
      )}
    >
      {icons[type] || icons.info}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

// ====== VALIDATION HELPERS ======
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const validatePhone = (phone) => /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/.test(phone)
const validateUrl = (url) => {
  try { new URL(url); return true } catch { return false }
}

const defaultFormData = {
  siteName: "LUCKYGIFTS",
  siteTagline: "Luxury Prize Draw Platform",
  supportEmail: "support@luckygifts.com",
  supportPhone: "+966 50 000 0000",
  address: "Riyadh, Saudi Arabia",
  timezone: "UTC+3",
  currency: "USD",
  aboutUs: "LUCKYGIFTS is a luxury prize draw platform...",
  privacyPolicy: "Your privacy is important to us...",
  termsOfService: "By using our platform...",
  faqContent: "Q: How do I participate?\nA: Simply...",
  contactEmail: "contact@luckygifts.com",
  whatsappNumber: "+966 50 000 0001",
  telegramLink: "https://t.me/luckygifts",
  instagramLink: "https://instagram.com/luckygifts",
  twitterLink: "https://twitter.com/luckygifts",
  facebookLink: "https://facebook.com/luckygifts",
  metaTitle: "LUCKYGIFTS - Luxury Prize Draw Platform",
  metaDescription: "Win luxury prizes...",
  metaKeywords: "luxury, prizes, draw, win, rolex, ferrari",
  googleAnalytics: "UA-XXXXXXXX-X",
  primaryColor: "#d4af37",
  secondaryColor: "#1a1a2e",
  accentColor: "#c9a84c",
  fontFamily: "Inter",
  borderRadius: "8",
  logoPreview: null,
  faviconPreview: null,
}

export default function AdminSettingsPage() {
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState("general")
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [hasChanges, setHasChanges] = useState(false)

  const logoInputRef = useRef(null)
  const faviconInputRef = useRef(null)

  const [formData, setFormData] = useState(defaultFormData)
  const [errors, setErrors] = useState({})
  const [originalData, setOriginalData] = useState(defaultFormData)

  // ====== تحميل الإعدادات من قاعدة البيانات ======
  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings")
        if (!res.ok) return
        const data = await res.json()
        if (data && Object.keys(data).length > 0) {
          setFormData(prev => ({ ...prev, ...data }))
          setOriginalData(prev => ({ ...prev, ...data }))
        }
      } catch (err) {
        console.error("Failed to load settings:", err)
      } finally {
        setIsLoading(false)
      }
    }
    loadSettings()
  }, [])

  const showToast = (message, type = "info") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setHasChanges(true)
    if (errors[field]) {
      setErrors(prev => { const e = {...prev}; delete e[field]; return e })
    }
  }

  const validateForm = () => {
    const newErrors: any = {}
    if (!formData.siteName.trim()) newErrors.siteName = "Site name is required"
    if (!formData.supportEmail.trim()) {
      newErrors.supportEmail = "Support email is required"
    } else if (!validateEmail(formData.supportEmail)) {
      newErrors.supportEmail = "Invalid email format"
    }
    if (formData.supportPhone && !validatePhone(formData.supportPhone)) {
      newErrors.supportPhone = "Invalid phone format"
    }
    if (formData.contactEmail && !validateEmail(formData.contactEmail)) {
      newErrors.contactEmail = "Invalid email format"
    }
    if (formData.telegramLink && !validateUrl(formData.telegramLink)) newErrors.telegramLink = "Invalid URL"
    if (formData.instagramLink && !validateUrl(formData.instagramLink)) newErrors.instagramLink = "Invalid URL"
    if (formData.twitterLink && !validateUrl(formData.twitterLink)) newErrors.twitterLink = "Invalid URL"
    if (formData.facebookLink && !validateUrl(formData.facebookLink)) newErrors.facebookLink = "Invalid URL"
    if (formData.metaTitle.length > 60) newErrors.metaTitle = "Title should be under 60 characters"
    if (formData.metaDescription.length > 160) newErrors.metaDescription = "Description should be under 160 characters"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ====== الحفظ الحقيقي ======
  const handleSave = async () => {
    if (!validateForm()) {
      showToast("Please fix the errors before saving", "error")
      return
    }

    setIsSaving(true)
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to save")
      }

      setOriginalData({ ...formData })
      setHasChanges(false)
      showToast("Settings saved successfully!", "success")
    } catch (err: any) {
      showToast(err.message || "Error saving settings", "error")
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    if (hasChanges && !window.confirm("Are you sure? All unsaved changes will be lost.")) return
    setFormData({ ...originalData })
    setErrors({})
    setHasChanges(false)
    showToast("Settings reset to defaults", "info")
  }

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith("image/")) { showToast("Please upload an image file", "error"); return }
    if (file.size > 5 * 1024 * 1024) { showToast("Image must be under 5MB", "error"); return }
    const reader = new FileReader()
    reader.onload = (event) => {
      setFormData(prev => ({ ...prev, [type === "logo" ? "logoPreview" : "faviconPreview"]: event.target.result }))
      setHasChanges(true)
      showToast(`${type === "logo" ? "Logo" : "Favicon"} uploaded successfully!`, "success")
    }
    reader.readAsDataURL(file)
  }

  const tabs = [
    { id: "general", label: "General", icon: Globe },
    { id: "pages", label: "Pages", icon: FileText },
    { id: "contact", label: "Contact", icon: Mail },
    { id: "seo", label: "SEO", icon: Hash },
    { id: "appearance", label: "Appearance", icon: Palette },
  ]

  const FormInput = ({ label, field, type = "text", placeholder, icon: Icon, required = false, helper, maxLength, textarea = false }) => {
    const hasError = errors[field]
    return (
      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-luxury-gold-400" />}
          {label}
          {required && <span className="text-red-400">*</span>}
        </label>
        {textarea ? (
          <textarea
            value={formData[field] || ""}
            onChange={(e) => handleChange(field, e.target.value)}
            placeholder={placeholder}
            rows={4}
            maxLength={maxLength}
            className={cn("luxury-input w-full resize-none transition-all", hasError && "border-red-500/50 focus:border-red-500")}
          />
        ) : (
          <input
            type={type}
            value={formData[field] || ""}
            onChange={(e) => handleChange(field, e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            className={cn("luxury-input w-full transition-all", hasError && "border-red-500/50 focus:border-red-500")}
          />
        )}
        {hasError && (
          <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />{hasError}
          </motion.p>
        )}
        {helper && !hasError && <p className="text-xs text-muted-foreground">{helper}</p>}
        {maxLength && <p className="text-xs text-muted-foreground text-right">{formData[field]?.length || 0}/{maxLength}</p>}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <header className="sticky top-0 z-40 bg-luxury-blue-950/95 backdrop-blur-xl border-b border-luxury-blue-800/30">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg luxury-gradient-text">Admin Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">ahazatb@gmail.com</span>
            <Link href="/" className="p-2 text-muted-foreground hover:text-luxury-gold-400 transition-colors">
              <LogOut className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-luxury-blue-950 border-r border-luxury-blue-800/30 hidden lg:block">
          <nav className="p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  pathname === link.href
                    ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-blue-900/50 hover:text-foreground"
                )}>
                <link.icon className="w-5 h-5" />
                {link.label}
                {pathname === link.href && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-display mb-2">Settings</h1>
              <p className="text-muted-foreground">Manage your platform configuration</p>
            </div>
            <div className="flex items-center gap-3">
              {hasChanges && (
                <span className="text-sm text-luxury-gold-400 flex items-center gap-1 animate-pulse">
                  <AlertCircle className="w-4 h-4" />
                  Unsaved changes
                </span>
              )}
              <button onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-luxury-blue-800/30 text-muted-foreground hover:text-luxury-gold-400 hover:border-luxury-gold-400/30 transition-all text-sm">
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button onClick={handleSave} disabled={isSaving || !hasChanges}
                className={cn("luxury-button flex items-center gap-2 transition-all", (!hasChanges || isSaving) && "opacity-50 cursor-not-allowed")}>
                {isSaving ? (<><Loader2 className="w-5 h-5 animate-spin" />Saving...</>) : (<><Save className="w-5 h-5" />Save Changes</>)}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
              <span className="ml-3 text-muted-foreground">Loading settings...</span>
            </div>
          ) : (
            <>
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                {tabs.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                      activeTab === tab.id
                        ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                        : "text-muted-foreground hover:bg-luxury-blue-900/50 hover:text-foreground"
                    )}>
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>

                  {activeTab === "general" && (
                    <div className="space-y-6">
                      <div className="luxury-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                          <Globe className="w-5 h-5 text-luxury-gold-400" />General Settings
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormInput label="Site Name" field="siteName" icon={Type} required helper="This appears in the header and browser tab" />
                          <FormInput label="Site Tagline" field="siteTagline" icon={Type} helper="Short description under the site name" />
                          <FormInput label="Support Email" field="supportEmail" type="email" icon={Mail} required />
                          <FormInput label="Support Phone" field="supportPhone" type="tel" icon={Phone} />
                          <FormInput label="Address" field="address" icon={MapPin} />
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Timezone</label>
                            <select value={formData.timezone} onChange={(e) => handleChange("timezone", e.target.value)} className="luxury-input w-full">
                              <option value="UTC+0">UTC+0 (London)</option>
                              <option value="UTC+1">UTC+1 (Paris, Berlin)</option>
                              <option value="UTC+2">UTC+2 (Cairo, Athens)</option>
                              <option value="UTC+3">UTC+3 (Riyadh, Moscow)</option>
                              <option value="UTC+4">UTC+4 (Dubai)</option>
                              <option value="UTC+5">UTC+5 (Islamabad)</option>
                              <option value="UTC+8">UTC+8 (Beijing, Singapore)</option>
                              <option value="UTC+9">UTC+9 (Tokyo)</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Currency</label>
                            <select value={formData.currency} onChange={(e) => handleChange("currency", e.target.value)} className="luxury-input w-full">
                              <option value="USD">USD ($)</option>
                              <option value="EUR">EUR (€)</option>
                              <option value="GBP">GBP (£)</option>
                              <option value="SAR">SAR (ر.س)</option>
                              <option value="AED">AED (د.إ)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "pages" && (
                    <div className="space-y-6">
                      <div className="luxury-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                          <FileText className="w-5 h-5 text-luxury-gold-400" />Page Content
                        </h2>
                        <div className="space-y-6">
                          <FormInput label="About Us" field="aboutUs" icon={FileText} textarea helper="This appears on the About page" />
                          <FormInput label="Privacy Policy" field="privacyPolicy" icon={FileText} textarea helper="Legal privacy policy content" />
                          <FormInput label="Terms of Service" field="termsOfService" icon={FileText} textarea helper="Legal terms and conditions" />
                          <FormInput label="FAQ Content" field="faqContent" icon={FileText} textarea helper="Frequently asked questions (one per line)" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "contact" && (
                    <div className="space-y-6">
                      <div className="luxury-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                          <Mail className="w-5 h-5 text-luxury-gold-400" />Contact Information
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormInput label="Contact Email" field="contactEmail" type="email" icon={Mail} />
                          <FormInput label="WhatsApp Number" field="whatsappNumber" type="tel" icon={Smartphone} />
                          <FormInput label="Telegram Link" field="telegramLink" type="url" icon={Link2} helper="Full URL including https://" />
                          <FormInput label="Instagram Link" field="instagramLink" type="url" icon={Link2} />
                          <FormInput label="Twitter/X Link" field="twitterLink" type="url" icon={Link2} />
                          <FormInput label="Facebook Link" field="facebookLink" type="url" icon={Link2} />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "seo" && (
                    <div className="space-y-6">
                      <div className="luxury-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                          <Hash className="w-5 h-5 text-luxury-gold-400" />SEO Settings
                        </h2>
                        <div className="space-y-6">
                          <FormInput label="Meta Title" field="metaTitle" icon={Type} maxLength={60} helper="Recommended: 50-60 characters" />
                          <FormInput label="Meta Description" field="metaDescription" icon={FileText} maxLength={160} helper="Recommended: 150-160 characters" />
                          <FormInput label="Meta Keywords" field="metaKeywords" icon={Hash} helper="Comma-separated keywords" />
                          <FormInput label="Google Analytics ID" field="googleAnalytics" icon={Hash} helper="Format: UA-XXXXXXXX-X or G-XXXXXXXX" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "appearance" && (
                    <div className="space-y-6">
                      <div className="luxury-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                          <Palette className="w-5 h-5 text-luxury-gold-400" />Appearance Settings
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                              <ImageIcon className="w-4 h-4 text-luxury-gold-400" />Site Logo
                            </label>
                            <div className="flex items-center gap-4">
                              <div className="w-20 h-20 rounded-xl bg-luxury-blue-900/30 border border-luxury-blue-800/30 flex items-center justify-center overflow-hidden">
                                {formData.logoPreview ? <img src={formData.logoPreview} alt="Logo preview" className="w-full h-full object-contain" /> : <ImageIcon className="w-8 h-8 text-luxury-gold-400/50" />}
                              </div>
                              <div className="flex flex-col gap-2">
                                <button onClick={() => logoInputRef.current?.click()}
                                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-luxury-blue-800/30 hover:border-luxury-gold-400/50 text-sm text-muted-foreground hover:text-luxury-gold-400 transition-all">
                                  <Upload className="w-4 h-4" />Upload Logo
                                </button>
                                {formData.logoPreview && (
                                  <button onClick={() => { setFormData(prev => ({...prev, logoPreview: null})); setHasChanges(true) }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all">
                                    <Trash2 className="w-4 h-4" />Remove
                                  </button>
                                )}
                              </div>
                            </div>
                            <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "logo")} />
                            <p className="text-xs text-muted-foreground">Recommended: 200x60px, PNG or SVG</p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                              <ImageIcon className="w-4 h-4 text-luxury-gold-400" />Favicon
                            </label>
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 rounded-xl bg-luxury-blue-900/30 border border-luxury-blue-800/30 flex items-center justify-center overflow-hidden">
                                {formData.faviconPreview ? <img src={formData.faviconPreview} alt="Favicon preview" className="w-full h-full object-contain" /> : <ImageIcon className="w-6 h-6 text-luxury-gold-400/50" />}
                              </div>
                              <div className="flex flex-col gap-2">
                                <button onClick={() => faviconInputRef.current?.click()}
                                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-luxury-blue-800/30 hover:border-luxury-gold-400/50 text-sm text-muted-foreground hover:text-luxury-gold-400 transition-all">
                                  <Upload className="w-4 h-4" />Upload Favicon
                                </button>
                                {formData.faviconPreview && (
                                  <button onClick={() => { setFormData(prev => ({...prev, faviconPreview: null})); setHasChanges(true) }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all">
                                    <Trash2 className="w-4 h-4" />Remove
                                  </button>
                                )}
                              </div>
                            </div>
                            <input ref={faviconInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "favicon")} />
                            <p className="text-xs text-muted-foreground">Recommended: 32x32px or 180x180px</p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium">Primary Color</label>
                            <div className="flex items-center gap-3">
                              <input type="color" value={formData.primaryColor} onChange={(e) => handleChange("primaryColor", e.target.value)} className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0" />
                              <input type="text" value={formData.primaryColor} onChange={(e) => handleChange("primaryColor", e.target.value)} className="luxury-input w-32 font-mono text-sm" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Secondary Color</label>
                            <div className="flex items-center gap-3">
                              <input type="color" value={formData.secondaryColor} onChange={(e) => handleChange("secondaryColor", e.target.value)} className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0" />
                              <input type="text" value={formData.secondaryColor} onChange={(e) => handleChange("secondaryColor", e.target.value)} className="luxury-input w-32 font-mono text-sm" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Accent Color</label>
                            <div className="flex items-center gap-3">
                              <input type="color" value={formData.accentColor} onChange={(e) => handleChange("accentColor", e.target.value)} className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0" />
                              <input type="text" value={formData.accentColor} onChange={(e) => handleChange("accentColor", e.target.value)} className="luxury-input w-32 font-mono text-sm" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Font Family</label>
                            <select value={formData.fontFamily} onChange={(e) => handleChange("fontFamily", e.target.value)} className="luxury-input w-full">
                              <option value="Inter">Inter (Modern)</option>
                              <option value="Poppins">Poppins (Friendly)</option>
                              <option value="Playfair">Playfair Display (Elegant)</option>
                              <option value="Roboto">Roboto (Clean)</option>
                              <option value="Montserrat">Montserrat (Bold)</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Border Radius (px)</label>
                            <input type="range" min="0" max="24" value={formData.borderRadius} onChange={(e) => handleChange("borderRadius", e.target.value)} className="w-full accent-luxury-gold-400" />
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>0px (Sharp)</span>
                              <span className="text-luxury-gold-400 font-medium">{formData.borderRadius}px</span>
                              <span>24px (Round)</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="luxury-card p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <Eye className="w-5 h-5 text-luxury-gold-400" />Live Preview
                        </h3>
                        <div className="p-6 rounded-xl border border-luxury-blue-800/30" style={{ background: formData.secondaryColor, borderRadius: `${formData.borderRadius}px` }}>
                          <div className="flex items-center gap-4 mb-4">
                            {formData.logoPreview ? (
                              <img src={formData.logoPreview} alt="Logo" className="h-10 w-auto" />
                            ) : (
                              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ background: formData.primaryColor }}>L</div>
                            )}
                            <div>
                              <h4 style={{ color: formData.primaryColor }} className="font-bold text-lg">{formData.siteName}</h4>
                              <p className="text-sm text-gray-400">{formData.siteTagline}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button className="px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ background: formData.primaryColor, borderRadius: `${formData.borderRadius}px` }}>Primary Button</button>
                            <button className="px-4 py-2 rounded-lg text-sm font-medium border" style={{ borderColor: formData.accentColor, color: formData.accentColor, borderRadius: `${formData.borderRadius}px` }}>Secondary Button</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
