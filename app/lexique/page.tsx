"use client"

import { useState } from "react"
import { LEXIQUE, LEXIQUE_CATEGORIES, searchLexique } from "@/lib/lexique-data"
import { useLanguage } from "@/contexts/LanguageContext"

const CATEGORY_COLORS: Record<string, { border: string; text: string; bg: string; badge: string }> = {
  amber:  { border: "border-amber-500/40",  text: "text-amber-400",  bg: "bg-amber-500/10",  badge: "bg-amber-500/20 text-amber-300" },
  teal:   { border: "border-teal-500/40",   text: "text-teal-400",   bg: "bg-teal-500/10",   badge: "bg-teal-500/20 text-teal-300" },
  blue:   { border: "border-blue-500/40",   text: "text-blue-400",   bg: "bg-blue-500/10",   badge: "bg-blue-500/20 text-blue-300" },
  red:    { border: "border-red-500/40",    text: "text-red-400",    bg: "bg-red-500/10",    badge: "bg-red-500/20 text-red-300" },
  orange: { border: "border-orange-500/40", text: "text-orange-400", bg: "bg-orange-500/10", badge: "bg-orange-500/20 text-orange-300" },
  lime:   { border: "border-lime-500/40",   text: "text-lime-400",   bg: "bg-lime-500/10",   badge: "bg-lime-500/20 text-lime-300" },
  violet: { border: "border-violet-500/40", text: "text-violet-400", bg: "bg-violet-500/10", badge: "bg-violet-500/20 text-violet-300" },
}

export default function LexiquePage() {
  const { showFr } = useLanguage()
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const searchResults = query.length > 1 ? searchLexique(query) : null
  const displayed = searchResults
    ? searchResults
    : activeCategory
    ? LEXIQUE.filter(e => e.category === activeCategory)
    : LEXIQUE

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#c9a227]">📚 {showFr ? "Lexique 40K" : "40K Glossary"}</h1>
        <p className="text-[#555570] text-xs mt-1">
          {showFr
            ? `${LEXIQUE.length} termes — datasheet, mouvement, combat, mission, jargon`
            : `${LEXIQUE.length} terms — datasheet, movement, combat, mission, jargon`}
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555570]">🔍</div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={showFr ? "Rechercher un terme... (FNP, trade, CT, alpha strike...)" : "Search a term... (FNP, trade, BS, alpha strike...)"}
          className="w-full pl-9 pr-4 py-2.5 bg-[#161620] border border-[#2a2a3a] rounded-lg text-[#e8e8f0] placeholder-[#555570] focus:outline-none focus:border-[#c9a227] transition-colors text-sm"
          autoComplete="off"
        />
        {query && (
          <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555570] hover:text-[#e8e8f0]">✕</button>
        )}
      </div>

      {/* Category filters */}
      {!query && (
        <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
          <button
            onClick={() => setActiveCategory(null)}
            className={`shrink-0 px-3 py-1.5 rounded-full border text-xs transition-all ${
              !activeCategory ? "border-[#c9a227] bg-[#c9a227]/20 text-[#c9a227]" : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa]"
            }`}
          >
            {showFr ? "Tout" : "All"} <span className="opacity-50 ml-0.5">{LEXIQUE.length}</span>
          </button>
          {LEXIQUE_CATEGORIES.map(cat => {
            const colors = CATEGORY_COLORS[cat.color]
            const count = LEXIQUE.filter(e => e.category === cat.id).length
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id === activeCategory ? null : cat.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full border text-xs transition-all ${
                  activeCategory === cat.id
                    ? `${colors.border} ${colors.bg} ${colors.text}`
                    : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa]"
                }`}
              >
                {showFr ? cat.label : cat.labelEn} <span className="opacity-50 ml-0.5">{count}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Results count when searching */}
      {query.length > 1 && (
        <p className="text-[#555570] text-xs mb-3">
          {displayed.length === 0
            ? (showFr ? `Aucun résultat pour "${query}"` : `No results for "${query}"`)
            : `${displayed.length} ${showFr ? "résultat(s)" : "result(s)"}`}
        </p>
      )}

      {/* Entries */}
      <div className="space-y-2">
        {displayed.map(entry => {
          const cat = LEXIQUE_CATEGORIES.find(c => c.id === entry.category)
          const colors = CATEGORY_COLORS[cat?.color ?? "amber"]
          return (
            <div
              key={entry.id}
              className={`bg-[#161620] border rounded-lg p-3.5 ${colors.border}`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`font-mono font-bold text-sm ${colors.text}`}>{entry.term}</span>
                  {entry.termFr && entry.termFr !== entry.term && (
                    <span className="text-[#555570] text-xs">/ {entry.termFr}</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${colors.badge}`}>
                    {entry.tag}
                  </span>
                  <span className="text-[9px] text-[#3a3a50] font-mono uppercase">
                    {showFr ? cat?.label : cat?.labelEn}
                  </span>
                </div>
              </div>
              <p className="text-[#8888aa] text-xs leading-relaxed">
                {showFr ? entry.desc : entry.descEn}
              </p>
            </div>
          )
        })}
      </div>

      {displayed.length === 0 && query.length <= 1 && (
        <p className="text-[#555570] text-center py-8 italic">
          {showFr ? "Aucun terme dans cette catégorie" : "No terms in this category"}
        </p>
      )}
    </div>
  )
}
