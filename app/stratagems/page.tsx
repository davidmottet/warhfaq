"use client"

import { useState } from "react"
import Link from "next/link"
import { RULES_SECTIONS } from "@/lib/rules-data"

const PHASE_FILTER = [
  { id: "all", label: "Tous" },
  { id: "any", label: "N'importe quelle" },
  { id: "command", label: "Commandement" },
  { id: "movement", label: "Mouvement adverse" },
  { id: "shooting", label: "Tirs" },
  { id: "charge", label: "Charge" },
  { id: "fight", label: "Combat" },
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
  const [showFr, setShowFr] = useState(true)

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
          <h1 className="text-xl font-bold text-[#c9a227]">📜 Stratagèmes de Base</h1>
          <p className="text-[#555570] text-xs mt-1">Core Stratagems — disponibles pour tous les joueurs</p>
        </div>
        <button
          onClick={() => setShowFr(!showFr)}
          className="px-3 py-1.5 rounded border border-[#2a2a3a] text-[#8888aa] text-xs hover:border-[#c9a227]/50 hover:text-[#c9a227] transition-all"
        >
          {showFr ? "FR" : "EN"}
        </button>
      </div>

      {/* Info box */}
      <div className="mb-5 p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg">
        <p className="text-[#8888aa] text-xs leading-relaxed">
          <span className="text-[#c9a227] font-bold">Règles : </span>
          Max 1 fois le même stratagème par phase · Max 1 stratagème sur la même unité par phase · Pas sur unités Choquées · +1 PC chaque Phase de Commandement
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
            {f.label}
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
                  <span className="text-[#555570] text-xs uppercase tracking-wider">Stratagème Fondamental</span>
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
        <p className="text-[#555570] text-center py-8 italic">Aucun stratagème pour ce filtre</p>
      )}

      <div className="mt-6 p-3 bg-[#111118] border border-[#2a2a3a] rounded-lg">
        <p className="text-[#555570] text-xs">
          💡 Des stratagèmes supplémentaires sont disponibles dans chaque Codex. Seuls les stratagèmes fondamentaux des Core Rules sont listés ici.
        </p>
      </div>
    </div>
  )
}
