"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/", label: "Accueil", labelEn: "Home", icon: "⚔️" },
  { href: "/game", label: "Partie", labelEn: "Game", icon: "🎮" },
  { href: "/rules", label: "Règles", labelEn: "Rules", icon: "📖" },
  { href: "/reference", label: "Référence", labelEn: "Ref", icon: "📋" },
  { href: "/stratagems", label: "Stratagèmes", labelEn: "Strats", icon: "📜" },
]

export default function NavBar() {
  const pathname = usePathname()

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
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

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
              <span className="text-[10px] font-medium truncate">{link.labelEn}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
