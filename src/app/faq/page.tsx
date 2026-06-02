"use client"

import { motion } from "framer-motion"
import { HelpCircle, Loader2 } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useState, useEffect } from "react"

type FAQ = {
  id: string
  category: string
  question: string
  answer: string
  sort_order: number
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-luxury-blue-800/30 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between text-left hover:text-luxury-gold-300 transition-colors"
      >
        <span className="font-medium pr-4">{question}</span>
        <svg
          className={`w-5 h-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-4 text-muted-foreground leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  )
}

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFAQs = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/faqs")
        if (!res.ok) throw new Error("Failed to fetch FAQs")
        const data = await res.json()
        setFaqs(data || [])
      } catch (err: any) {
        setError("Failed to load FAQs")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchFAQs()
  }, [])

  // Group FAQs by category
  const groupedFAQs = faqs.reduce((acc, faq) => {
    if (!acc[faq.category]) acc[faq.category] = []
    acc[faq.category].push(faq)
    return acc
  }, {} as Record<string, FAQ[]>)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative py-24 bg-gradient-to-b from-luxury-blue-900/50 to-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
              <HelpCircle className="w-10 h-10 text-luxury-gold-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Frequently Asked <span className="luxury-gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our products, services, and policies.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="luxury-container py-20">
        <div className="max-w-3xl mx-auto space-y-8">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-10 h-10 text-luxury-gold-400 animate-spin" />
              <p className="text-muted-foreground">Loading FAQs...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <p className="text-red-400 text-lg">{error}</p>
            </div>
          )}

          {!loading && !error && Object.keys(groupedFAQs).length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p>No FAQs found.</p>
            </div>
          )}

          {!loading && !error && Object.entries(groupedFAQs).map(([category, questions], sectionIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="luxury-card p-8"
            >
              <h2 className="text-xl font-semibold mb-6 text-luxury-gold-300">{category}</h2>
              <div className="space-y-2">
                {questions.map((item) => (
                  <FAQItem key={item.id} question={item.question} answer={item.answer} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
