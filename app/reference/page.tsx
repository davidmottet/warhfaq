"use client"

import { useState } from "react"
import { WOUND_TABLE } from "@/lib/rules-data"

const MOVE_TYPES = [
  { name: "Rester Immobile", nameEn: "Remain Stationary", dist: "—", eligible: "Toute unité", after: "Aucun effet sur les règles de déplacement", ref: "09.04" },
  { name: "Mouvement Normal", nameEn: "Normal Move", dist: "≤ M\"", eligible: "Non-engagée sur le champ de bataille", after: "Doit être non-engagée", ref: "09.05" },
  { name: "Avance", nameEn: "Advance", dist: "D6 + M\"", eligible: "Non-engagée", after: "Non-engagée · Pas de charge · Pas d'action", ref: "09.06" },
  { name: "Repli", nameEn: "Fall-back", dist: "≤ M\"", eligible: "Engagée", after: "Non-engagée · Pas de tir · Pas de charge", ref: "09.07" },
  { name: "Resserrement", nameEn: "Pile-in", dist: "≤ 3\"", eligible: "Phase de Combat : engagée ou ayant chargé", after: "Doit être engagée", ref: "12.03" },
  { name: "Consolidation", nameEn: "Consolidation", dist: "≤ 3\"", eligible: "Phase de Combat : éligible pour combattre", after: "Vers ennemis / objectifs", ref: "12.08" },
]

const COHERENCY_RULES = [
  { rule: "≤ 2\" horizontal + 5\" vertical", desc: "d'au moins UNE autre figurine de l'unité" },
  { rule: "≤ 9\" horizontal + 5\" vertical", desc: "de TOUTES les autres figurines de l'unité" },
]

const ENGAGEMENT = [
  { rule: "Portée d'engagement", desc: "2\" horizontal + 5\" vertical" },
  { rule: "Engagée", desc: "Au moins une figurine amie à portée d'engagement d'un ennemi" },
  { rule: "Non-engagée", desc: "Aucune figurine de l'unité n'est à portée d'engagement" },
]

const SHOOTING_TYPES = [
  { name: "Tir Normal", nameEn: "Normal Shooting", condition: "Non-engagée, pas d'avance", weapons: "Toutes les armes à distance", ref: "10.04" },
  { name: "Tir d'Assaut", nameEn: "Assault Shooting", condition: "Non-engagée, avance effectuée, armes [ASSAUT]", weapons: "[ASSAUT] uniquement", ref: "10.05" },
  { name: "Tir Courte Portée", nameEn: "Close-quarters", condition: "Engagée, armes [COURTE PORTÉE] ou MONSTRE/VÉHICULE", weapons: "[COURTE PORTÉE] · MONSTRES/VÉHICULES avec -1", ref: "10.06" },
  { name: "Tir Indirect", nameEn: "Indirect Shooting", condition: "Non-engagée, pas d'avance, armes [TIR INDIRECT]", weapons: "[TIR INDIRECT] · Cibles non-visibles, -1 pour toucher, couvert", ref: "10.07" },
]

const COVER_RULES = [
  "La cible est dans une zone de terrain avec la caractéristique Couvert",
  "L'attaquant ne peut pas tracer de ligne vers la figurine entière sans croiser une zone Couvert",
  "Effet : +1 aux jets de sauvegarde d'armure contre les attaques à distance (max 3+)",
  "Les sauvegardes invulnérables ne sont PAS affectées",
]

const STRATAGEM_TIMING = [
  { name: "Command Re-roll", when: "N'importe quelle phase, après un jet", cost: "1PC" },
  { name: "Insane Bravery", when: "Phase Commandement — étape Choc de Bataille", cost: "1PC" },
  { name: "Epic Challenge", when: "Phase Combat — juste après sélection CHARACTER", cost: "1PC" },
  { name: "Explosives", when: "Phase Tirs — votre tour", cost: "1PC" },
  { name: "Crushing Impact", when: "Phase Charge — après charge MONSTRE/VÉHICULE", cost: "1PC" },
  { name: "Fire Overwatch", when: "Fin Phase Mouvement adverse", cost: "1PC" },
  { name: "Rapid Ingress", when: "Fin Phase Mouvement adverse (pas T1)", cost: "1PC" },
  { name: "Smokescreen", when: "Début Phase Tirs adverse", cost: "1PC" },
  { name: "Heroic Intervention", when: "Fin Phase Charge adverse", cost: "1PC" },
]

export default function ReferencePage() {
  const [activeTab, setActiveTab] = useState("attack")

  const tabs = [
    { id: "attack", label: "Attaque", icon: "⚔️" },
    { id: "movement", label: "Mouvement", icon: "👣" },
    { id: "shooting", label: "Tirs", icon: "🔫" },
    { id: "terrain", label: "Terrain", icon: "🏚️" },
    { id: "stratagems", label: "Strats", icon: "📜" },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#c9a227]">📋 Référence Rapide</h1>
        <p className="text-[#555570] text-xs mt-1">Tableaux et séquences de jeu</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 overflow-x-auto pb-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 px-3 py-2 rounded-lg text-sm transition-all border ${
              activeTab === tab.id
                ? "border-[#c9a227] bg-[#c9a227]/20 text-[#c9a227]"
                : "border-[#2a2a3a] text-[#555570] hover:text-[#8888aa] hover:bg-[#161620]"
            }`}
          >
            <span className="mr-1">{tab.icon}</span>{tab.label}
          </button>
        ))}
      </div>

      {/* Attack sequence */}
      {activeTab === "attack" && (
        <div className="space-y-4">
          {/* Wound table */}
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Tableau des Blessures — Force vs Résistance</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              <div className="grid grid-cols-[1fr_auto] bg-[#111118] px-3 py-2 border-b border-[#2a2a3a]">
                <span className="text-[#555570] text-xs font-bold uppercase">Condition</span>
                <span className="text-[#555570] text-xs font-bold uppercase">Jet Requis</span>
              </div>
              {WOUND_TABLE.map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr_auto] items-center px-3 py-2.5 ${i < WOUND_TABLE.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <span className="text-[#8888aa] text-sm">{row.condition}</span>
                  <span className="text-[#c9a227] font-bold text-lg font-mono ml-4">{row.result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Attack sequence */}
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Séquence d&apos;Attaque Complète</h2>
            <div className="space-y-2">
              {[
                { n: "1", title: "Sélectionner les Armes", ref: "04.01", items: ["Tirs : une ou plusieurs armes à distance", "Combat : une arme de mêlée obligatoire"] },
                { n: "2", title: "Sélectionner les Cibles", ref: "04.02", items: ["Tirs : visible + à portée + non-engagée", "Combat : unités engagées avec la figurine"] },
                { n: "3", title: "Jets pour Toucher", ref: "05.01", items: ["D6 ≥ CT (tirs) ou CC (combat)", "1 non-modifié = toujours raté", "6 non-modifié = coup critique (déclenche [COUPS LÉTAUX] etc.)"] },
                { n: "4", title: "Jets pour Blesser", ref: "05.02", items: ["D6 selon tableau Force vs Résistance", "1 non-modifié = toujours raté", "6 non-modifié = blessure critique (déclenche [BLESSURES DÉVASTATRICES] etc.)"] },
                { n: "5", title: "Jets de Sauvegarde", ref: "05.03", items: ["D6 + PA ≥ Sv = sauvé", "InSv possible à la place (indépendant du PA)", "1 non-modifié = toujours raté", "Allouer aux gardes du corps avant les PERSONNAGES"] },
                { n: "6", title: "Infliger les Dégâts", ref: "05.04", items: ["Résoudre du résultat le plus bas au plus haut", "Figurine perd Blessures = D de l'arme", "0 Blessures = figurine détruite"] },
              ].map((step) => (
                <div key={step.n} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-[#c9a227]/20 border border-[#c9a227]/40 text-[#c9a227] text-xs font-bold flex items-center justify-center shrink-0">{step.n}</span>
                    <span className="text-[#e8e8f0] font-semibold text-sm">{step.title}</span>
                    <span className="text-[#555570] text-xs ml-auto font-mono">{step.ref}</span>
                  </div>
                  <ul className="space-y-1">
                    {step.items.map((item, i) => (
                      <li key={i} className="text-[#8888aa] text-xs flex items-start gap-1.5">
                        <span className="text-[#555570] shrink-0">·</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords quick ref */}
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Mots-clés d&apos;Armes Importants</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {[
                { kw: "[ASSAUT]", desc: "Peut tirer après avoir avancé" },
                { kw: "[EXPLOSION]", desc: "Pas sur unités engagées avec amis · +attacks si 6-10 ou 11+ figurines cibles" },
                { kw: "[COURTE PORTÉE]", desc: "Peut tirer même si engagée" },
                { kw: "[COUPS LÉTAUX]", desc: "Coup critique = blesse automatiquement (pas de jet pour blesser)" },
                { kw: "[BLESSURES DÉVASTATRICES]", desc: "Blessure critique = D blessures mortelles directes (pas de save)" },
                { kw: "[LOURD]", desc: "+1 pour toucher si l'unité est restée immobile" },
                { kw: "[MELTA X]", desc: "+X dégâts à demi-portée" },
                { kw: "[PISTOLET]", desc: "Peut tirer si engagée (cibles engagées uniquement)" },
                { kw: "[PRÉCISION]", desc: "Coup critique = allouer à n'importe quelle figurine (y.c. PERSONNAGE)" },
                { kw: "[TIR RAPIDE X]", desc: "+X attaques à demi-portée" },
                { kw: "[TIR INDIRECT]", desc: "Peut cibler des unités non-visibles · -1 pour toucher · couvert pour la cible" },
              ].map((item, i, arr) => (
                <div key={i} className={`flex items-start gap-3 px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <span className="text-[#c9a227] font-mono text-xs font-bold shrink-0 mt-0.5">{item.kw}</span>
                  <span className="text-[#8888aa] text-xs">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Movement */}
      {activeTab === "movement" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Types de Déplacement</h2>
            <div className="space-y-2">
              {MOVE_TYPES.map((mv) => (
                <div key={mv.ref} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#e8e8f0] font-semibold text-sm">{mv.name}</span>
                      <span className="text-[#555570] text-xs">/ {mv.nameEn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#c9a227] font-mono text-sm font-bold">{mv.dist}</span>
                      <span className="text-[#555570] text-xs font-mono">{mv.ref}</span>
                    </div>
                  </div>
                  <p className="text-[#555570] text-xs">Éligible : {mv.eligible}</p>
                  <p className="text-[#8888aa] text-xs mt-0.5">Après : {mv.after}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Cohésion de l&apos;Unité (03.03)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-2">
              {COHERENCY_RULES.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#c9a227] shrink-0 text-sm">✓</span>
                  <div>
                    <span className="text-[#e8e8f0] text-sm font-semibold">{r.rule}</span>
                    <span className="text-[#555570] text-sm"> {r.desc}</span>
                  </div>
                </div>
              ))}
              <p className="text-[#8888aa] text-xs pt-1 border-t border-[#2a2a3a]">Si non-cohésion en fin de tour : retirez des figurines jusqu&apos;à la cohésion (figurines retirées = détruites).</p>
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Engagement (03.04)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {ENGAGEMENT.map((r, i) => (
                <div key={i}>
                  <span className="text-[#e8e8f0] text-sm font-semibold">{r.rule} : </span>
                  <span className="text-[#8888aa] text-sm">{r.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shooting */}
      {activeTab === "shooting" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Types de Tirs (Phase de Tirs)</h2>
            <div className="space-y-2">
              {SHOOTING_TYPES.map((st) => (
                <div key={st.ref} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#e8e8f0] font-semibold text-sm">{st.name}</span>
                    <span className="text-[#555570] text-xs font-mono">{st.ref}</span>
                  </div>
                  <p className="text-[#555570] text-xs">Condition : {st.condition}</p>
                  <p className="text-[#8888aa] text-xs mt-0.5">Armes : {st.weapons}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Tir Instantané (Snap Shooting 15.09)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              <p className="text-[#8888aa] text-xs">· Une seule unité ennemie visible à 24\" max</p>
              <p className="text-[#8888aa] text-xs">· Touche uniquement sur un 6 non-modifié (ignore CT)</p>
              <p className="text-[#8888aa] text-xs">· Aucun relancer autorisé</p>
            </div>
          </div>
        </div>
      )}

      {/* Terrain */}
      {activeTab === "terrain" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Catégories de Terrain (13.02)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {[
                { cat: "EXPOSÉ", desc: "Pas de couvert, pas d'entrave", ex: "Cratères, barbelés" },
                { cat: "LÉGER", desc: "Couvert +1 save, pas d'entrave", ex: "Barricades, murs bas" },
                { cat: "DENSE", desc: "Bloque la visibilité, couvert +1 save", ex: "Bâtiments, forêts" },
                { cat: "DIFFICILE", desc: "Ralentit le mouvement (traverse = demi-distance)", ex: "Décombres, rivières" },
                { cat: "INFRANCHISSABLE", desc: "Ne peut pas être traversé", ex: "Falaises, lave" },
              ].map((item, i, arr) => (
                <div key={i} className={`px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[#c9a227] font-bold text-xs">{item.cat}</span>
                    <span className="text-[#8888aa] text-xs">{item.desc}</span>
                  </div>
                  <span className="text-[#555570] text-xs italic">Ex : {item.ex}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Bénéfice du Couvert (13.08)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {COVER_RULES.map((r, i) => (
                <p key={i} className="text-[#8888aa] text-xs flex items-start gap-1.5">
                  <span className="text-[#555570] shrink-0">·</span>{r}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Objectifs (14.01)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              <p className="text-[#8888aa] text-xs">· Zone de contrôle : 3&quot; horizontal + 5&quot; vertical du centre</p>
              <p className="text-[#8888aa] text-xs">· Contrôlé par le joueur avec le total CO le plus élevé dans la zone</p>
              <p className="text-[#8888aa] text-xs">· Unités Choquées = CO 0</p>
              <p className="text-[#8888aa] text-xs">· Capacité &ldquo;Secured&rdquo; : l&apos;objectif reste contrôlé même si l&apos;ennemi a plus de CO</p>
            </div>
          </div>
        </div>
      )}

      {/* Stratagems timing */}
      {activeTab === "stratagems" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Timing des Stratagèmes de Base</h2>
            <div className="space-y-2">
              {STRATAGEM_TIMING.map((s, i) => (
                <div key={i} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#e8e8f0] font-semibold text-sm">{s.name}</span>
                    <span className="text-[#c9a227] font-bold text-xs font-mono">{s.cost}</span>
                  </div>
                  <p className="text-[#555570] text-xs">{s.when}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Règles des Stratagèmes (15.01)</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              <p className="text-[#8888aa] text-xs">· Max 1 fois le même stratagème par phase par joueur</p>
              <p className="text-[#8888aa] text-xs">· Max 1 stratagème ciblant la même unité par phase</p>
              <p className="text-[#8888aa] text-xs">· Impossible de cibler des unités Choquées</p>
              <p className="text-[#8888aa] text-xs">· Les deux joueurs gagnent +1 PC en Phase de Commandement</p>
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">Capacités Spéciales de Référence</h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {[
                { cap: "FRAPPE EN PREMIER", desc: "Combat avant les autres unités (accordé aux chargeurs)" },
                { cap: "FRAPPE EN DERNIER", desc: "Combat après les autres unités" },
                { cap: "FRAPPE EN PROFONDEUR", desc: "Peut être placé en réserves stratégiques au lieu du déploiement" },
                { cap: "ÉCLAIREURS X", desc: "Mouvement de X\" avant le premier tour de bataille" },
                { cap: "OPÉRATEUR SOLITAIRE", desc: "Ne peut pas être ciblé à distance sauf si cible éligible la plus proche" },
              ].map((item, i, arr) => (
                <div key={i} className={`px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <div className="text-[#c9a227] font-bold text-xs mb-0.5">{item.cap}</div>
                  <div className="text-[#8888aa] text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
