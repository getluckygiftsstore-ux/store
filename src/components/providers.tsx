"use client"

import { SessionProvider } from "next-auth/react"
import { LanguageProvider } from "@/i18n"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider refetchInterval={0} refetchOnWindowFocus={false}>
      <LanguageProvider>
        {children}
      </LanguageProvider>
    </SessionProvider>
  )
}
