"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import toast from "react-hot-toast"

const contactInfo = [
  { icon: Mail, label: "Email", value: "support@luckystore.com", href: "mailto:support@luckystore.com" },
  { icon: Phone, label: "Phone", value: "+1 (800) 123-4567", href: "tel:+18001234567" },
  { icon: MapPin, label: "Address", value: "Dubai Marina, Dubai, UAE", href: "#" },
  { icon: Clock, label: "Hours", value: "24/7 Premium Support", href: "#" },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setFormData({ name: "", email: "", subject: "", message: "" })
    toast.success("Message sent successfully! We'll get back to you soon.")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative py-24 bg-gradient-to-b from-luxury-blue-900/50 to-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Get in <span className="luxury-gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions? Our premium support team is here to help you 24/7.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="luxury-container py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="luxury-card p-6 flex items-center gap-4 hover:border-luxury-gold-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-luxury-gold-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="font-medium">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="luxury-card p-8">
              <h2 className="text-2xl font-bold font-display mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name" required value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="luxury-input w-full" />
                  <input type="email" placeholder="Email Address" required value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="luxury-input w-full" />
                </div>
                <input type="text" placeholder="Subject" required value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="luxury-input w-full" />
                <textarea placeholder="Your Message" required rows={6} value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="luxury-input w-full resize-none" />
                <button type="submit" disabled={isSubmitting}
                  className="luxury-button w-full md:w-auto flex items-center justify-center gap-2 disabled:opacity-50">
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><Send className="w-5 h-5" /> Send Message</>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
