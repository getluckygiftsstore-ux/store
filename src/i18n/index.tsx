"use client"

import { useState, useEffect, createContext, useContext } from "react"
import en from "./en"
import ar from "./ar"
import fr from "./fr"

const translations: Record<string, any> = { en, ar, fr }
const RTL_LANGUAGES = ["ar"]

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English", flag: "🇬🇧" },
  { code: "ar", label: "AR", name: "العربية", flag: "🇸🇦" },
  { code: "fr", label: "FR", name: "Français", flag: "🇫🇷" },
]

export const LanguageContext = createContext<any>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState("en")

  useEffect(() => {
    const saved = localStorage.getItem("lang") || "en"
    if (translations[saved]) setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.dir = RTL_LANGUAGES.includes(lang) ? "rtl" : "ltr"
    document.documentElement.lang = lang
    localStorage.setItem("lang", lang)
  }, [lang])

  const t = translations[lang] || translations["en"]

  return (
    <LanguageContext.Provider value={{ lang, setLang: setLangState, t, LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  return useContext(LanguageContext)
}
