import type { Metadata } from "next"
import { Inter, Playfair_Display, Noto_Sans_Arabic } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Toaster } from "react-hot-toast"
import { createClient } from "@supabase/supabase-js"

async function getAppearanceSettings() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { data } = await supabase
      .from("settings")
      .select("key, value")
      .in("key", ["primaryColor", "secondaryColor", "accentColor", "borderRadius", "fontFamily"])

    return (data || []).reduce((acc: any, row: any) => {
      acc[row.key] = row.value
      return acc
    }, {})
  } catch {
    return {}
  }
}

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  display: "swap"
})

const notoSansArabic = Noto_Sans_Arabic({ 
  subsets: ["arabic"], 
  variable: "--font-noto-sans-arabic",
  display: "swap"
})

export const metadata: Metadata = {
  title: "LuckyStore Shope | Premium Luxury E-Commerce",
  description: "Discover premium luxury products at LuckyStore Shope. Exclusive collections of luxury watches, tech, and cash prizes.",
  keywords: "luxury, ecommerce, premium, watches, tech, lucky store",
  authors: [{ name: "LuckyStore Shope" }],
  openGraph: {
    title: "LuckyStore Shope | Premium Luxury E-Commerce",
    description: "Discover premium luxury products at LuckyStore Shope",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getAppearanceSettings()

  const cssVars = {
    "--app-primary-color":   settings.primaryColor   || "#d4af37",
    "--app-secondary-color": settings.secondaryColor || "#1a1a2e",
    "--app-accent-color":    settings.accentColor    || "#c9a84c",
    "--app-border-radius":   `${settings.borderRadius || 8}px`,
    "--app-font-family":     settings.fontFamily     || "Inter",
  } as React.CSSProperties

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${notoSansArabic.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <meta name="theme-color" content="#d4af37" />
      </head>
      <body className={`${inter.className} min-h-screen bg-background`} style={cssVars}>
        <Providers>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              style: {
                background: '#0f1d4d',
                color: '#fbbf24',
                border: '1px solid rgba(251, 191, 36, 0.3)',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}