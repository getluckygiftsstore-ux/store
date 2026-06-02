import { createClient } from "@supabase/supabase-js"
import { Shield } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

async function getPrivacyPolicy(): Promise<string> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data, error } = await supabase
      .from("settings")
      .select("value")
      .eq("key", "privacyPolicy")
      .single()
    if (error || !data) return ""
    return data.value
  } catch {
    return ""
  }
}

export default async function PrivacyPage() {
  const privacyPolicy = await getPrivacyPolicy()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative py-24 bg-gradient-to-b from-luxury-blue-900/50 to-background">
        <div className="luxury-container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
              <Shield className="w-10 h-10 text-luxury-gold-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Privacy <span className="luxury-gradient-text">Policy</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your privacy is our priority. Learn how we protect and handle your data.
            </p>
          </div>
        </div>
      </div>

      <div className="luxury-container py-20">
        <div className="max-w-4xl mx-auto">
          {privacyPolicy ? (
            <div className="space-y-4">
              {privacyPolicy.split("\n").map((line, i) =>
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
                { title: "Information We Collect", content: "We collect information you provide directly to us, including name, email address, phone number, shipping address, and payment information. We also collect browsing data, purchase history, and device information to improve your experience." },
                { title: "How We Use Your Information", content: "Your information is used to process orders, provide customer support, send promotional communications (with your consent), improve our services, and comply with legal obligations. We never sell your personal data to third parties." },
                { title: "Data Security", content: "We implement industry-standard security measures including SSL encryption, secure payment processing, and regular security audits. Your payment information is processed by PCI DSS compliant providers and never stored on our servers." },
                { title: "Cookies & Tracking", content: "We use cookies and similar technologies to enhance your browsing experience, remember preferences, and analyze website traffic. You can manage cookie preferences through your browser settings." },
                { title: "Your Rights", content: "You have the right to access, correct, or delete your personal data. You may also opt out of marketing communications at any time. Contact our support team to exercise these rights." },
                { title: "Contact Us", content: "For privacy-related inquiries, please contact us at privacy@luckystore.com or through our contact page." },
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
