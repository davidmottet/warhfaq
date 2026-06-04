"use client"

import Link from "next/link"
import { useState } from "react"
import { searchRules, WOUND_TABLE } from "@/lib/rules-data"
import { useLanguage } from "@/contexts/LanguageContext"

export default function HomePage() {
  const [query, setQuery] = useState("")
  const { showFr } = useLanguage()
  const results = query.length > 1 ? searchRules(query) : []

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">☠️</div>
        <h1 className="text-3xl font-bold text-[#c9a227] tracking-widest uppercase mb-1">WarhFAQ</h1>
        <p className="text-[#8888aa] text-sm">Warhammer 40,000 — Core Rules Companion</p>
        <p className="text-[#555570] text-xs mt-1 italic">"In the grim darkness of the far future, there is only war."</p>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555570] text-lg">🔍</div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={showFr ? "Rechercher une règle... (charge, sauvegarde, avance...)" : "Search a rule... (charge, save, advance...)"}
          className="w-full pl-10 pr-4 py-3 bg-[#161620] border border-[#2a2a3a] rounded-lg text-[#e8e8f0] placeholder-[#555570] focus:outline-none focus:border-[#c9a227] transition-colors text-sm"
          autoComplete="off"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555570] hover:text-[#e8e8f0]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Search Results */}
      {query.length > 1 && (
        <div className="mb-8">
          {results.length === 0 ? (
            <p className="text-[#555570] text-center py-4 italic">{showFr ? "Aucun résultat pour" : "No results for"} &ldquo;{query}&rdquo;</p>
          ) : (
            <div className="space-y-2">
              <p className="text-[#555570] text-xs mb-3">{results.length} {showFr ? "résultat(s) pour" : "result(s) for"} &ldquo;{query}&rdquo;</p>
              {results.slice(0, 8).map((rule) => (
                <Link
                  key={rule.id}
                  href={`/rules/${rule.section}#${rule.id}`}
                  className="block p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/50 hover:bg-[#1e1e2c] transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[#c9a227] text-xs font-mono">{rule.ref}</span>
                        <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? rule.titleFr : rule.title}</span>
                      </div>
                      <p className="text-[#555570] text-xs mt-0.5">{showFr ? rule.title : rule.titleFr}</p>
                      <p className="text-[#8888aa] text-xs mt-1 line-clamp-2">{showFr ? rule.contentFr : rule.content}</p>
                    </div>
                    <span className="text-[#555570] text-xs shrink-0">→</span>
                  </div>
                </Link>
              ))}
              {results.length > 8 && (
                <p className="text-[#555570] text-xs text-center">
                  +{results.length - 8} {showFr ? "autres résultats — affinez votre recherche" : "more results — refine your search"}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {!query && (
        <>
          {/* Quick Access */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <Link href="/game" className="block p-4 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/60 hover:bg-[#1e1e2c] transition-all text-center">
              <div className="text-3xl mb-2">🎮</div>
              <div className="text-[#e8e8f0] font-semibold text-sm">{showFr ? "Guide de Partie" : "Game Guide"}</div>
              <div className="text-[#555570] text-xs mt-1">{showFr ? "5 phases étape par étape" : "5 phases step by step"}</div>
            </Link>
            <Link href="/rules" className="block p-4 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/60 hover:bg-[#1e1e2c] transition-all text-center">
              <div className="text-3xl mb-2">📖</div>
              <div className="text-[#e8e8f0] font-semibold text-sm">{showFr ? "Toutes les Règles" : "All Rules"}</div>
              <div className="text-[#555570] text-xs mt-1">{showFr ? "Par section" : "By section"}</div>
            </Link>
            <Link href="/reference" className="block p-4 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/60 hover:bg-[#1e1e2c] transition-all text-center">
              <div className="text-3xl mb-2">📋</div>
              <div className="text-[#e8e8f0] font-semibold text-sm">{showFr ? "Référence Rapide" : "Quick Reference"}</div>
              <div className="text-[#555570] text-xs mt-1">{showFr ? "Tableaux & séquences" : "Tables & sequences"}</div>
            </Link>
            <Link href="/stratagems" className="block p-4 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/60 hover:bg-[#1e1e2c] transition-all text-center">
              <div className="text-3xl mb-2">📜</div>
              <div className="text-[#e8e8f0] font-semibold text-sm">{showFr ? "Stratagèmes" : "Stratagems"}</div>
              <div className="text-[#555570] text-xs mt-1">{showFr ? "Stratagèmes de base" : "Core stratagems"}</div>
            </Link>
            <Link href="/lexique" className="block p-4 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/60 hover:bg-[#1e1e2c] transition-all text-center col-span-2">
              <div className="text-3xl mb-2">📚</div>
              <div className="text-[#e8e8f0] font-semibold text-sm">{showFr ? "Lexique 40K" : "40K Glossary"}</div>
              <div className="text-[#555570] text-xs mt-1">{showFr ? "Stats, jargon, mots-clés — 70 termes expliqués" : "Stats, jargon, keywords — 70 terms explained"}</div>
            </Link>
          </div>

          {/* Wound table quick ref */}
          <div className="mb-6">
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-3">⚔️ {showFr ? "Tableau des Blessures (Force vs Résistance)" : "Wound Table (Strength vs Toughness)"}</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {WOUND_TABLE.map((row, i) => (
                <div key={i} className={`flex items-center justify-between px-3 py-2 ${i < WOUND_TABLE.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <span className="text-[#8888aa] text-xs">
                    {showFr
                    ? row.condition
                        .replace("TWICE (or more than twice)", "× 2+")
                        .replace("GREATER than", ">")
                        .replace("EQUAL to", "=")
                        .replace("LESS than", "<")
                        .replace("HALF (or less than half)", "½ or less")
                    : row.condition}
                  </span>
                  <span className="text-[#c9a227] font-bold text-sm font-mono">{row.result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Attack sequence summary */}
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-3">🎲 {showFr ? "Séquence d'Attaque" : "Attack Sequence"}</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
              {(showFr ? [
                { n: "1", title: "Toucher", desc: "D6 ≥ CT/CC · 6 = coup critique · 1 = raté" },
                { n: "2", title: "Blesser", desc: "D6 selon tableau Force/Résistance · 6 = blessure critique" },
                { n: "3", title: "Sauvegarder", desc: "D6 ± PA ≥ Sv (ou ≥ InSv = sauvé) · 1 = toujours raté" },
                { n: "4", title: "Dégâts", desc: "Figurine perd B = D de l'arme · 0 blessure = détruite" },
              ] : [
                { n: "1", title: "Hit", desc: "D6 ≥ BS/WS · 6 = critical hit · 1 = always fail" },
                { n: "2", title: "Wound", desc: "D6 per Strength vs Toughness table · 6 = critical wound" },
                { n: "3", title: "Save", desc: "D6 ± AP ≥ Sv (or ≥ InSv = saved) · 1 = always fail" },
                { n: "4", title: "Damage", desc: "Model loses W = weapon's D · 0 wounds = destroyed" },
              ]).map((step) => (
                <div key={step.n} className="flex items-start gap-3 py-1.5">
                  <span className="w-6 h-6 rounded-full bg-[#c9a227]/20 border border-[#c9a227]/40 text-[#c9a227] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{step.n}</span>
                  <div>
                    <span className="text-[#e8e8f0] text-sm font-semibold">{step.title}</span>
                    <span className="text-[#555570] text-xs"> — {step.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
