import { createClient } from "@supabase/supabase-js"
import { FileText } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

async function getTermsOfService(): Promise<string> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data, error } = await supabase
      .from("settings")
      .select("value")
      .eq("key", "termsOfService")
      .single()
    if (error || !data) return ""
    return data.value
  } catch {
    return ""
  }
}

export default async function TermsPage() {
  const termsOfService = await getTermsOfService()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative py-24 bg-gradient-to-b from-luxury-blue-900/50 to-background">
        <div className="luxury-container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
              <FileText className="w-10 h-10 text-luxury-gold-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Terms & <span className="luxury-gradient-text">Conditions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </div>
      </div>

      <div className="luxury-container py-20">
        <div className="max-w-4xl mx-auto">
          {termsOfService ? (
            <div className="space-y-4">
              {termsOfService.split("\n").map((line, i) =>
                line.trim() === "" ? (
                  <br key={i} />
                ) : (
                  <p key={i} className="text-muted-foreground leading-relaxed">
                    {line}
                  </p>
                )
              )}
            </div>
          ) : (
            <div className="space-y-12">
              {[
                { title: "Acceptance of Terms", content: "By accessing and using LuckyStore Shope, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services." },
                { title: "Products & Services", content: "LuckyStore offers luxury products and prize draw entries. All products are subject to availability. We reserve the right to discontinue any product at any time. Prize draws are governed by specific rules available on each product page." },
                { title: "Pricing & Payment", content: "All prices are displayed in your selected currency and include applicable taxes unless stated otherwise. Payment must be made in full at the time of purchase. We accept major credit cards, PayPal, and select cryptocurrencies." },
                { title: "Shipping & Delivery", content: "We ship worldwide using trusted carriers. Delivery times vary by location and shipping method. Risk of loss passes to you upon delivery. Please inspect packages upon receipt and report any damage within 48 hours." },
                { title: "Returns & Refunds", content: "Physical products may be returned within 30 days of delivery for a full refund, provided they are unused and in original packaging. Prize draw entries are non-refundable. Custom or personalized items cannot be returned." },
                { title: "Account Responsibilities", content: "You are responsible for maintaining the confidentiality of your account credentials. Notify us immediately of any unauthorized use. You must be 18 years or older to create an account and make purchases." },
                { title: "Intellectual Property", content: "All content on LuckyStore, including logos, designs, and product images, is protected by copyright and trademark laws. Unauthorized use is strictly prohibited." },
                { title: "Limitation of Liability", content: "LuckyStore shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific product or service." },
              ].map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
