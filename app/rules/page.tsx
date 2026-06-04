"use client"

import Link from "next/link"
import { useState } from "react"
import { RULES_SECTIONS, searchRules } from "@/lib/rules-data"
import { useLanguage } from "@/contexts/LanguageContext"

const CATEGORY_ORDER = ["Basic Rules", "The Battle Round", "Battlefields & Tactics", "Advanced Rules", "Reference"]

const SECTION_COLORS: Record<string, string> = {
  blue: "border-blue-500/40 text-blue-400",
  purple: "border-purple-500/40 text-purple-400",
  green: "border-green-500/40 text-green-400",
  red: "border-red-500/40 text-red-400",
  orange: "border-orange-500/40 text-orange-400",
  yellow: "border-yellow-500/40 text-yellow-400",
  indigo: "border-indigo-500/40 text-indigo-400",
  amber: "border-amber-500/40 text-amber-400",
  teal: "border-teal-500/40 text-teal-400",
  lime: "border-lime-500/40 text-lime-400",
  rose: "border-rose-500/40 text-rose-400",
  stone: "border-stone-500/40 text-stone-400",
  cyan: "border-cyan-500/40 text-cyan-400",
  violet: "border-violet-500/40 text-violet-400",
  pink: "border-pink-500/40 text-pink-400",
  slate: "border-slate-500/40 text-slate-400",
  gray: "border-gray-500/40 text-gray-400",
  emerald: "border-emerald-500/40 text-emerald-400",
}

export default function RulesPage() {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const { showFr } = useLanguage()
  const searchResults = query.length > 1 ? searchRules(query) : []

  const categories = CATEGORY_ORDER.filter(cat =>
    RULES_SECTIONS.some(s => s.category === cat)
  )

  const filteredSections = activeCategory
    ? RULES_SECTIONS.filter(s => s.category === activeCategory)
    : RULES_SECTIONS

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-[#c9a227]">📖 {showFr ? "Toutes les Règles" : "All Rules"}</h1>
        <span className="text-[#555570] text-xs">{RULES_SECTIONS.reduce((a, s) => a + s.rules.length, 0)} {showFr ? "règles" : "rules"}</span>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555570]">🔍</div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={showFr ? "Rechercher..." : "Search..."}
          className="w-full pl-9 pr-4 py-2.5 bg-[#161620] border border-[#2a2a3a] rounded-lg text-[#e8e8f0] placeholder-[#555570] focus:outline-none focus:border-[#c9a227] transition-colors text-sm"
        />
        {query && (
          <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555570]">✕</button>
        )}
      </div>

      {/* Search Results */}
      {query.length > 1 ? (
        <div>
          {searchResults.length === 0 ? (
            <p className="text-[#555570] text-center py-8 italic">{showFr ? "Aucun résultat pour" : "No results for"} &ldquo;{query}&rdquo;</p>
          ) : (
            <div className="space-y-2">
              <p className="text-[#555570] text-xs mb-2">{searchResults.length} {showFr ? "résultat(s)" : "result(s)"}</p>
              {searchResults.map((rule) => (
                <Link key={rule.id} href={`/rules/${rule.section}#${rule.id}`} className="block p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/50 transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#c9a227] text-xs font-mono">{rule.ref}</span>
                    <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? rule.titleFr : rule.title}</span>
                  </div>
                  <p className="text-[#8888aa] text-xs line-clamp-2">{showFr ? rule.contentFr : rule.content}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
            <button
              onClick={() => setActiveCategory(null)}
              className={`shrink-0 px-3 py-1.5 rounded-full border text-xs transition-all ${
                !activeCategory ? "border-[#c9a227] bg-[#c9a227]/20 text-[#c9a227]" : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa]"
              }`}
            >
              {showFr ? "Tout" : "All"}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                className={`shrink-0 px-3 py-1.5 rounded-full border text-xs transition-all ${
                  activeCategory === cat ? "border-[#c9a227] bg-[#c9a227]/20 text-[#c9a227]" : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa]"
                }`}
              >
                {showFr
                  ? cat.replace("Basic Rules", "Base").replace("The Battle Round", "Tour de Bataille").replace("Battlefields & Tactics", "Terrain & Tactiques").replace("Advanced Rules", "Avancées").replace("Reference", "Référence")
                  : cat}
              </button>
            ))}
          </div>

          {/* Sections list */}
          <div className="space-y-2">
            {filteredSections.map((section) => {
              const colorClass = SECTION_COLORS[section.color] || "border-[#3a3a50] text-[#8888aa]"
              const [borderClass, textClass] = colorClass.split(" ")
              return (
                <Link
                  key={section.id}
                  href={`/rules/${section.id}`}
                  className={`block p-3.5 bg-[#161620] border rounded-lg hover:bg-[#1e1e2c] transition-all ${borderClass}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{section.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono font-bold ${textClass}`}>{section.number}</span>
                          <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? section.titleFr : section.title}</span>
                        </div>
                        <span className="text-[#555570] text-xs">{showFr ? section.title : section.titleFr}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#555570] text-xs">{section.rules.length} {showFr ? "règles" : "rules"}</span>
                      <span className="text-[#555570]">→</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
