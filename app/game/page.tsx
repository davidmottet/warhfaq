"use client"

import { useState } from "react"
import { GAME_PHASES } from "@/lib/rules-data"
import { useLanguage } from "@/contexts/LanguageContext"

const PHASE_COLORS: Record<string, string> = {
  amber: "border-amber-500/50 bg-amber-500/10 text-amber-400",
  teal: "border-teal-500/50 bg-teal-500/10 text-teal-400",
  lime: "border-lime-500/50 bg-lime-500/10 text-lime-400",
  rose: "border-rose-500/50 bg-rose-500/10 text-rose-400",
  red: "border-red-500/50 bg-red-500/10 text-red-400",
}

const PHASE_ACTIVE_COLORS: Record<string, string> = {
  amber: "border-amber-400 bg-amber-400/20",
  teal: "border-teal-400 bg-teal-400/20",
  lime: "border-lime-400 bg-lime-400/20",
  rose: "border-rose-400 bg-rose-400/20",
  red: "border-red-400 bg-red-400/20",
}

const PHASE_TEXT: Record<string, string> = {
  amber: "text-amber-400",
  teal: "text-teal-400",
  lime: "text-lime-400",
  rose: "text-rose-400",
  red: "text-red-400",
}

const PHASE_BTN: Record<string, string> = {
  amber: "bg-amber-500/20 border-amber-500/50 text-amber-300 hover:bg-amber-500/30",
  teal: "bg-teal-500/20 border-teal-500/50 text-teal-300 hover:bg-teal-500/30",
  lime: "bg-lime-500/20 border-lime-500/50 text-lime-300 hover:bg-lime-500/30",
  rose: "bg-rose-500/20 border-rose-500/50 text-rose-300 hover:bg-rose-500/30",
  red: "bg-red-500/20 border-red-500/50 text-red-300 hover:bg-red-500/30",
}

export default function GamePage() {
  const [activePhase, setActivePhase] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const [battleRound, setBattleRound] = useState(1)
  const { showFr } = useLanguage()

  const phase = GAME_PHASES[activePhase]
  const step = phase.steps[activeStep]

  const nextStep = () => {
    if (activeStep < phase.steps.length - 1) {
      setActiveStep(s => s + 1)
    } else if (activePhase < GAME_PHASES.length - 1) {
      setActivePhase(p => p + 1)
      setActiveStep(0)
    } else {
      // End of all phases = end of turn
      if (battleRound < 5) {
        setBattleRound(r => r + 1)
      }
      setActivePhase(0)
      setActiveStep(0)
    }
  }

  const prevStep = () => {
    if (activeStep > 0) {
      setActiveStep(s => s - 1)
    } else if (activePhase > 0) {
      const prevPhase = GAME_PHASES[activePhase - 1]
      setActivePhase(p => p - 1)
      setActiveStep(prevPhase.steps.length - 1)
    }
  }

  const totalSteps = GAME_PHASES.reduce((acc, p) => acc + p.steps.length, 0)
  const currentGlobalStep = GAME_PHASES.slice(0, activePhase).reduce((acc, p) => acc + p.steps.length, 0) + activeStep + 1
  const progress = (currentGlobalStep / totalSteps) * 100

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#c9a227]">🎮 {showFr ? "Guide de Partie" : "Game Guide"}</h1>
          <p className="text-[#555570] text-xs">{showFr ? "Tour de Bataille" : "Battle Round"} {battleRound}/5</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[1,2,3,4,5].map(r => (
              <button
                key={r}
                onClick={() => setBattleRound(r)}
                className={`w-7 h-7 rounded text-xs font-mono transition-all ${
                  r === battleRound
                    ? "bg-[#c9a227]/20 border border-[#c9a227] text-[#c9a227]"
                    : r < battleRound
                    ? "bg-[#2a2a3a] border border-[#3a3a50] text-[#555570]"
                    : "border border-[#2a2a3a] text-[#555570]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Phase tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
        {GAME_PHASES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => { setActivePhase(i); setActiveStep(0) }}
            className={`flex flex-col items-center px-2 py-1.5 rounded border transition-all shrink-0 ${
              i === activePhase
                ? PHASE_ACTIVE_COLORS[p.color]
                : i < activePhase
                ? "border-[#3a3a50] bg-[#1e1e2c] opacity-60"
                : "border-[#2a2a3a] bg-[#111118] opacity-60 hover:opacity-80"
            }`}
          >
            <span className="text-xl">{p.icon}</span>
            <span className={`text-[9px] font-bold mt-0.5 ${i === activePhase ? PHASE_TEXT[p.color] : "text-[#555570]"}`}>
              {p.number}. {showFr ? p.titleFr.split(" ")[0] + (p.titleFr.split(" ")[1] ? " " + p.titleFr.split(" ")[1] : "") : p.title.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Current phase header */}
      <div className={`border rounded-t-lg p-3 ${PHASE_COLORS[phase.color]}`}>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{phase.icon}</span>
          <div>
            <h2 className="font-bold text-base">{showFr ? phase.titleFr : phase.title}</h2>
            <p className="text-xs opacity-70">{showFr ? phase.title : phase.titleFr}</p>
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="bg-[#161620] border border-t-0 border-[#2a2a3a] rounded-b-lg p-4 mb-4">
        {/* Steps progress */}
        <div className="flex gap-1 mb-4">
          {phase.steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`flex-1 h-1.5 rounded-full transition-all ${
                i === activeStep ? `${PHASE_TEXT[phase.color].replace("text-", "bg-").replace("-400", "-400")} opacity-100` :
                i < activeStep ? "bg-[#3a3a50]" : "bg-[#2a2a3a]"
              }`}
            />
          ))}
        </div>

        <div className="mb-1 flex items-center gap-2">
          <span className={`text-xs font-mono ${PHASE_TEXT[phase.color]}`}>
            {showFr ? "Étape" : "Step"} {activeStep + 1}/{phase.steps.length}
          </span>
        </div>

        <h3 className="text-[#e8e8f0] font-bold text-base mb-3">
          {showFr ? step.titleFr : step.title}
        </h3>
        <p className="text-[#8888aa] text-sm leading-relaxed">
          {showFr ? step.descriptionFr : step.description}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-3">
        <button
          onClick={prevStep}
          disabled={activePhase === 0 && activeStep === 0}
          className="flex-1 py-2.5 rounded-lg border border-[#2a2a3a] text-[#8888aa] text-sm disabled:opacity-30 hover:bg-[#1e1e2c] hover:text-[#e8e8f0] transition-all"
        >
          {showFr ? "← Précédent" : "← Previous"}
        </button>
        <button
          onClick={nextStep}
          className={`flex-2 flex-1 py-2.5 rounded-lg border text-sm font-semibold transition-all ${PHASE_BTN[phase.color]}`}
        >
          {activePhase === GAME_PHASES.length - 1 && activeStep === phase.steps.length - 1
            ? battleRound < 5 ? `${showFr ? "Tour" : "Round"} ${battleRound + 1} →` : (showFr ? "Fin de partie !" : "Game Over!")
            : showFr ? "Suivant →" : "Next →"}
        </button>
      </div>

      {/* Global progress */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-[#555570] mb-1">
          <span>{showFr ? "Progression du tour" : "Turn Progress"}</span>
          <span>{currentGlobalStep}/{totalSteps}</span>
        </div>
        <div className="h-1 bg-[#2a2a3a] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#c9a227] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Quick reminder */}
      <div className="mt-6 p-3 bg-[#111118] border border-[#2a2a3a] rounded-lg">
        <p className="text-[#555570] text-xs uppercase tracking-widest mb-2">📌 {showFr ? "Rappel de Partie" : "Game Reminder"}</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-[#161620] rounded p-2">
            <div className="text-[#c9a227] font-bold text-lg">{battleRound}/5</div>
            <div className="text-[#555570] text-xs">{showFr ? "Tours" : "Rounds"}</div>
          </div>
          <div className="bg-[#161620] rounded p-2">
            <div className="text-[#c9a227] font-bold text-lg">{activePhase + 1}/5</div>
            <div className="text-[#555570] text-xs">Phase</div>
          </div>
          <div className="bg-[#161620] rounded p-2">
            <div className="text-[#c9a227] font-bold text-lg">+1</div>
            <div className="text-[#555570] text-xs">{showFr ? "PC/tour" : "CP/round"}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
