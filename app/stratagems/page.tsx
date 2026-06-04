"use client"

import { useState } from "react"
import Link from "next/link"
import { RULES_SECTIONS } from "@/lib/rules-data"
import { useLanguage } from "@/contexts/LanguageContext"

const PHASE_FILTER = [
  { id: "all", label: "Tous", labelEn: "All" },
  { id: "any", label: "N'importe quelle", labelEn: "Any Phase" },
  { id: "command", label: "Commandement", labelEn: "Command" },
  { id: "movement", label: "Mouvement adverse", labelEn: "Enemy Move" },
  { id: "shooting", label: "Tirs", labelEn: "Shooting" },
  { id: "charge", label: "Charge", labelEn: "Charge" },
  { id: "fight", label: "Combat", labelEn: "Fight" },
]

const PHASE_KEYWORDS: Record<string, string[]> = {
  command: ["command phase", "battle-shock step", "commandement", "choc de bataille"],
  movement: ["movement phase", "mouvement"],
  shooting: ["shooting phase", "tirs"],
  charge: ["charge phase", "charge"],
  fight: ["fight phase", "combat"],
  any: ["any phase", "n'importe quelle"],
}

export default function StratagemsPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const { showFr } = useLanguage()

  const stratSection = RULES_SECTIONS.find(s => s.id === "stratagems")
  const stratagems = stratSection?.rules || []

  const filtered = stratagems.filter(s => {
    if (activeFilter === "all") return true
    const keywords = PHASE_KEYWORDS[activeFilter] || []
    const text = (s.content + s.contentFr).toLowerCase()
    return keywords.some(k => text.includes(k))
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#c9a227]">📜 {showFr ? "Stratagèmes de Base" : "Core Stratagems"}</h1>
          <p className="text-[#555570] text-xs mt-1">{showFr ? "Stratagèmes fondamentaux — disponibles pour tous les joueurs" : "Core Stratagems — available to all players"}</p>
        </div>
      </div>

      {/* Info box */}
      <div className="mb-5 p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg">
        <p className="text-[#8888aa] text-xs leading-relaxed">
          <span className="text-[#c9a227] font-bold">{showFr ? "Règles : " : "Rules: "}</span>
          {showFr
            ? "Max 1 fois le même stratagème par phase · Max 1 stratagème sur la même unité par phase · Pas sur unités Choquées · +1 PC chaque Phase de Commandement"
            : "Max 1 of the same stratagem per phase · Max 1 stratagem on the same unit per phase · Not on Battle-shocked units · +1 CP each Command Phase"}
        </p>
      </div>

      {/* Phase filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-4">
        {PHASE_FILTER.map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`shrink-0 px-3 py-1.5 rounded-full border text-xs transition-all ${
              activeFilter === f.id
                ? "border-[#c9a227] bg-[#c9a227]/20 text-[#c9a227]"
                : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa]"
            }`}
          >
            {showFr ? f.label : f.labelEn}
          </button>
        ))}
      </div>

      {/* Stratagems grid */}
      <div className="space-y-3">
        {filtered.map((strat) => {
          const isCpLine = strat.title.match(/\((\d+PC)\)/)
          const cp = isCpLine ? isCpLine[1] : "1PC"

          return (
            <Link
              key={strat.id}
              href={`/rules/stratagems#${strat.id}`}
              className="block bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden hover:border-[#c9a227]/50 hover:bg-[#1e1e2c] transition-all"
            >
              {/* Header bar */}
              <div className="flex items-center justify-between px-3 py-2 bg-[#111118] border-b border-[#2a2a3a]">
                <div className="flex items-center gap-2">
                  <span className="text-[#c9a227] font-bold text-xs font-mono">{cp}</span>
                  <span className="text-[#555570] text-xs">·</span>
                  <span className="text-[#555570] text-xs uppercase tracking-wider">{showFr ? "Stratagème Fondamental" : "Core Stratagem"}</span>
                </div>
                <span className="text-[#555570] text-xs font-mono">{strat.ref}</span>
              </div>

              <div className="p-3">
                <h3 className="text-[#e8e8f0] font-bold text-sm mb-2">
                  {showFr ? strat.titleFr : strat.title}
                </h3>
                <p className="text-[#8888aa] text-xs leading-relaxed">
                  {showFr ? strat.contentFr : strat.content}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-[#555570] text-center py-8 italic">{showFr ? "Aucun stratagème pour ce filtre" : "No stratagems for this filter"}</p>
      )}

      <div className="mt-6 p-3 bg-[#111118] border border-[#2a2a3a] rounded-lg">
        <p className="text-[#555570] text-xs">
          💡 {showFr
            ? "Des stratagèmes supplémentaires sont disponibles dans chaque Codex. Seuls les stratagèmes fondamentaux des Core Rules sont listés ici."
            : "Additional stratagems are available in each Codex. Only the core stratagems from the Core Rules are listed here."}
        </p>
      </div>
    </div>
  )
}
