"use client"

import { createContext, useContext, useEffect, useState } from "react"

type LanguageContextType = {
  showFr: boolean
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextType>({
  showFr: true,
  toggle: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [showFr, setShowFr] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("warhfaq-lang")
    if (stored === "en") setShowFr(false)
  }, [])

  const toggle = () => {
    setShowFr(prev => {
      const next = !prev
      localStorage.setItem("warhfaq-lang", next ? "fr" : "en")
      return next
    })
  }

  return (
    <LanguageContext.Provider value={{ showFr, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
