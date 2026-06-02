"use client"

import Link from "next/link"
import { use, useState } from "react"
import { getSectionById, RULES_SECTIONS } from "@/lib/rules-data"
import { notFound } from "next/navigation"

const SECTION_COLORS: Record<string, { border: string; text: string; bg: string }> = {
  blue:    { border: "border-blue-500/40",    text: "text-blue-400",    bg: "bg-blue-500/10" },
  purple:  { border: "border-purple-500/40",  text: "text-purple-400",  bg: "bg-purple-500/10" },
  green:   { border: "border-green-500/40",   text: "text-green-400",   bg: "bg-green-500/10" },
  red:     { border: "border-red-500/40",     text: "text-red-400",     bg: "bg-red-500/10" },
  orange:  { border: "border-orange-500/40",  text: "text-orange-400",  bg: "bg-orange-500/10" },
  yellow:  { border: "border-yellow-500/40",  text: "text-yellow-400",  bg: "bg-yellow-500/10" },
  indigo:  { border: "border-indigo-500/40",  text: "text-indigo-400",  bg: "bg-indigo-500/10" },
  amber:   { border: "border-amber-500/40",   text: "text-amber-400",   bg: "bg-amber-500/10" },
  teal:    { border: "border-teal-500/40",    text: "text-teal-400",    bg: "bg-teal-500/10" },
  lime:    { border: "border-lime-500/40",    text: "text-lime-400",    bg: "bg-lime-500/10" },
  rose:    { border: "border-rose-500/40",    text: "text-rose-400",    bg: "bg-rose-500/10" },
  stone:   { border: "border-stone-500/40",   text: "text-stone-400",   bg: "bg-stone-500/10" },
  cyan:    { border: "border-cyan-500/40",    text: "text-cyan-400",    bg: "bg-cyan-500/10" },
  violet:  { border: "border-violet-500/40",  text: "text-violet-400",  bg: "bg-violet-500/10" },
  pink:    { border: "border-pink-500/40",    text: "text-pink-400",    bg: "bg-pink-500/10" },
  slate:   { border: "border-slate-500/40",   text: "text-slate-400",   bg: "bg-slate-500/10" },
  gray:    { border: "border-gray-500/40",    text: "text-gray-400",    bg: "bg-gray-500/10" },
  emerald: { border: "border-emerald-500/40", text: "text-emerald-400", bg: "bg-emerald-500/10" },
}

export default function SectionPage({ params }: { params: Promise<{ sectionId: string }> }) {
  const { sectionId } = use(params)
  const section = getSectionById(sectionId)
  const [showFr, setShowFr] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)

  if (!section) notFound()

  const colors = SECTION_COLORS[section.color] || SECTION_COLORS.gray

  // Find prev/next sections
  const allSections = RULES_SECTIONS
  const currentIndex = allSections.findIndex(s => s.id === section.id)
  const prevSection = currentIndex > 0 ? allSections[currentIndex - 1] : null
  const nextSection = currentIndex < allSections.length - 1 ? allSections[currentIndex + 1] : null

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#555570] mb-4">
        <Link href="/rules" className="hover:text-[#c9a227] transition-colors">Règles</Link>
        <span>/</span>
        <span className={colors.text}>{section.titleFr}</span>
      </div>

      {/* Section header */}
      <div className={`border rounded-lg p-4 mb-5 ${colors.border} ${colors.bg}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{section.icon}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className={`font-mono text-sm font-bold ${colors.text}`}>{section.number}</span>
                <h1 className="text-[#e8e8f0] font-bold text-lg">{showFr ? section.titleFr : section.title}</h1>
              </div>
              <p className="text-[#555570] text-xs">{showFr ? section.title : section.titleFr} · {section.categoryFr}</p>
            </div>
          </div>
          <button
            onClick={() => setShowFr(!showFr)}
            className="px-2 py-1 rounded border border-[#2a2a3a] text-[#8888aa] text-xs hover:border-[#c9a227]/50 hover:text-[#c9a227] transition-all"
          >
            {showFr ? "FR" : "EN"}
          </button>
        </div>
      </div>

      {/* Rules */}
      <div className="space-y-2 mb-6">
        {section.rules.map((rule) => (
          <div
            key={rule.id}
            id={rule.id}
            className={`border rounded-lg transition-all scroll-mt-4 ${
              expanded === rule.id
                ? `${colors.border} bg-[#1e1e2c]`
                : "border-[#2a2a3a] bg-[#161620] hover:border-[#3a3a50]"
            }`}
          >
            <button
              className="w-full text-left p-3.5"
              onClick={() => setExpanded(expanded === rule.id ? null : rule.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-mono text-xs font-bold ${colors.text}`}>{rule.ref}</span>
                    <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? rule.titleFr : rule.title}</span>
                  </div>
                  {expanded !== rule.id && (
                    <p className="text-[#555570] text-xs mt-1 line-clamp-1">{showFr ? rule.contentFr : rule.content}</p>
                  )}
                </div>
                <span className={`shrink-0 text-sm transition-transform ${expanded === rule.id ? "rotate-180" : ""} ${colors.text}`}>▾</span>
              </div>
            </button>

            {expanded === rule.id && (
              <div className="px-3.5 pb-3.5">
                <div className={`border-t pt-3 ${colors.border}/30`}>
                  <p className="text-[#c8c8d8] text-sm leading-relaxed whitespace-pre-line">
                    {showFr ? rule.contentFr : rule.content}
                  </p>
                  {rule.pageRef && (
                    <p className="text-[#555570] text-xs mt-3 italic">
                      Source: Core Rules, page {rule.pageRef}
                    </p>
                  )}
                  {rule.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {rule.tags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 bg-[#2a2a3a] text-[#555570] text-[10px] rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prev / Next navigation */}
      <div className="flex gap-2">
        {prevSection ? (
          <Link
            href={`/rules/${prevSection.id}`}
            className="flex-1 p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/40 transition-all text-center"
          >
            <div className="text-[#555570] text-xs mb-1">← Précédent</div>
            <div className="text-[#e8e8f0] text-sm font-semibold">{prevSection.icon} {prevSection.titleFr}</div>
          </Link>
        ) : <div className="flex-1" />}
        {nextSection ? (
          <Link
            href={`/rules/${nextSection.id}`}
            className="flex-1 p-3 bg-[#161620] border border-[#2a2a3a] rounded-lg hover:border-[#c9a227]/40 transition-all text-center"
          >
            <div className="text-[#555570] text-xs mb-1">Suivant →</div>
            <div className="text-[#e8e8f0] text-sm font-semibold">{nextSection.icon} {nextSection.titleFr}</div>
          </Link>
        ) : <div className="flex-1" />}
      </div>
    </div>
  )
}
