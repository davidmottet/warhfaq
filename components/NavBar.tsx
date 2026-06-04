"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/contexts/LanguageContext"

const links = [
  { href: "/", label: "Accueil", labelEn: "Home", labelMobile: "Accueil", labelMobileEn: "Home", icon: "⚔️" },
  { href: "/game", label: "Partie", labelEn: "Game", labelMobile: "Partie", labelMobileEn: "Game", icon: "🎮" },
  { href: "/rules", label: "Règles", labelEn: "Rules", labelMobile: "Règles", labelMobileEn: "Rules", icon: "📖" },
  { href: "/reference", label: "Référence", labelEn: "Reference", labelMobile: "Réf.", labelMobileEn: "Ref.", icon: "📋" },
  { href: "/stratagems", label: "Stratagèmes", labelEn: "Stratagems", labelMobile: "Strats", labelMobileEn: "Strats", icon: "📜" },
  { href: "/lexique", label: "Lexique", labelEn: "Glossary", labelMobile: "Lex.", labelMobileEn: "Lex.", icon: "📚" },
]

export default function NavBar() {
  const pathname = usePathname()
  const { showFr, toggle } = useLanguage()

  return (
    <>
      {/* Desktop top nav */}
      <header className="hidden md:flex items-center justify-between px-6 py-3 border-b border-[#2a2a3a] bg-[#0d0d15] sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">☠️</span>
          <span className="text-[#c9a227] font-bold text-lg tracking-widest uppercase">WarhFAQ</span>
          <span className="text-[#555570] text-xs ml-1">40K Rules</span>
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded text-sm transition-all ${
                pathname === link.href
                  ? "bg-[#c9a227]/20 text-[#c9a227] font-semibold"
                  : "text-[#8888aa] hover:text-[#e8e8f0] hover:bg-[#1e1e2c]"
              }`}
            >
              <span className="mr-1">{link.icon}</span>
              {showFr ? link.label : link.labelEn}
            </Link>
          ))}
          <button
            onClick={toggle}
            className="ml-3 px-3 py-1.5 rounded border border-[#2a2a3a] text-xs font-mono font-bold transition-all hover:border-[#c9a227]/50 hover:text-[#c9a227] text-[#8888aa]"
            title={showFr ? "Switch to English" : "Passer en français"}
          >
            {showFr ? "FR" : "EN"}
          </button>
        </nav>
      </header>

      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-2.5 border-b border-[#2a2a3a] bg-[#0d0d15] sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-1.5">
          <span>☠️</span>
          <span className="text-[#c9a227] font-bold tracking-widest uppercase text-sm">WarhFAQ</span>
        </Link>
        <button
          onClick={toggle}
          className="px-3 py-1.5 rounded border border-[#2a2a3a] text-xs font-mono font-bold transition-all hover:border-[#c9a227]/50 hover:text-[#c9a227] text-[#8888aa]"
          title={showFr ? "Switch to English" : "Passer en français"}
        >
          {showFr ? "FR" : "EN"}
        </button>
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#2a2a3a] bg-[#0d0d15]">
        <div className="flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-all ${
                pathname === link.href
                  ? "text-[#c9a227]"
                  : "text-[#555570]"
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              <span className="text-[10px] font-medium truncate">{showFr ? link.labelMobile : link.labelMobileEn}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
