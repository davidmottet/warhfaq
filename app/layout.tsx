import type { Metadata, Viewport } from "next"
import "./globals.css"
import NavBar from "@/components/NavBar"
import { LanguageProvider } from "@/contexts/LanguageContext"

export const metadata: Metadata = {
  title: "WarhFAQ — 40K Rules Companion",
  description: "Référence interactive des règles de Warhammer 40,000",
  manifest: "/manifest.json",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#e8e8f0]">
        <LanguageProvider>
          <NavBar />
          <main className="flex-1 pb-20 md:pb-8">{children}</main>
        </LanguageProvider>
      </body>
    </html>
  )
}
