"use client"

import { useState } from "react"
import { WOUND_TABLE } from "@/lib/rules-data"
import { useLanguage } from "@/contexts/LanguageContext"

const MOVE_TYPES = [
  { name: "Rester Immobile", nameEn: "Remain Stationary", dist: "—", eligible: "Toute unité", eligibleEn: "Any unit", after: "Aucun effet sur les règles de déplacement", afterEn: "No effect on movement rules", ref: "09.04" },
  { name: "Mouvement Normal", nameEn: "Normal Move", dist: "≤ M\"", eligible: "Non-engagée sur le champ de bataille", eligibleEn: "Not engaged on the battlefield", after: "Doit être non-engagée", afterEn: "Must be unengaged", ref: "09.05" },
  { name: "Avance", nameEn: "Advance", dist: "D6 + M\"", eligible: "Non-engagée", eligibleEn: "Not engaged", after: "Non-engagée · Pas de charge · Pas d'action", afterEn: "Not engaged · No charge · No action", ref: "09.06" },
  { name: "Repli", nameEn: "Fall Back", dist: "≤ M\"", eligible: "Engagée", eligibleEn: "Engaged", after: "Non-engagée · Pas de tir · Pas de charge", afterEn: "Not engaged · No shooting · No charge", ref: "09.07" },
  { name: "Resserrement", nameEn: "Pile In", dist: "≤ 3\"", eligible: "Phase de Combat : engagée ou ayant chargé", eligibleEn: "Fight phase: engaged or charged", after: "Doit être engagée", afterEn: "Must be engaged", ref: "12.03" },
  { name: "Consolidation", nameEn: "Consolidation", dist: "≤ 3\"", eligible: "Phase de Combat : éligible pour combattre", eligibleEn: "Fight phase: eligible to fight", after: "Vers ennemis / objectifs", afterEn: "Toward enemies / objectives", ref: "12.08" },
]

const COHERENCY_RULES = [
  { rule: "≤ 2\" horizontal + 5\" vertical", desc: "d'au moins UNE autre figurine de l'unité", descEn: "from at least ONE other model in the unit" },
  { rule: "≤ 9\" horizontal + 5\" vertical", desc: "de TOUTES les autres figurines de l'unité", descEn: "from ALL other models in the unit" },
]

const ENGAGEMENT = [
  { rule: "Portée d'engagement", ruleEn: "Engagement Range", desc: "2\" horizontal + 5\" vertical" },
  { rule: "Engagée", ruleEn: "Engaged", desc: "Au moins une figurine amie à portée d'engagement d'un ennemi", descEn: "At least one friendly model within engagement range of an enemy" },
  { rule: "Non-engagée", ruleEn: "Not Engaged", desc: "Aucune figurine de l'unité n'est à portée d'engagement", descEn: "No model in the unit is within engagement range" },
]

const SHOOTING_TYPES = [
  { name: "Tir Normal", nameEn: "Normal Shooting", condition: "Non-engagée, pas d'avance", conditionEn: "Not engaged, no advance", weapons: "Toutes les armes à distance", weaponsEn: "All ranged weapons", ref: "10.04" },
  { name: "Tir d'Assaut", nameEn: "Assault Shooting", condition: "Non-engagée, avance effectuée, armes [ASSAUT]", conditionEn: "Not engaged, advance made, [ASSAULT] weapons", weapons: "[ASSAUT] uniquement", weaponsEn: "[ASSAULT] only", ref: "10.05" },
  { name: "Tir Courte Portée", nameEn: "Close-quarters Shooting", condition: "Engagée, armes [COURTE PORTÉE] ou MONSTRE/VÉHICULE", conditionEn: "Engaged, [CLOSE-QUARTERS] weapons or MONSTER/VEHICLE", weapons: "[COURTE PORTÉE] · MONSTRES/VÉHICULES avec -1", weaponsEn: "[CLOSE-QUARTERS] · MONSTERS/VEHICLES with -1", ref: "10.06" },
  { name: "Tir Indirect", nameEn: "Indirect Shooting", condition: "Non-engagée, pas d'avance, armes [TIR INDIRECT]", conditionEn: "Not engaged, no advance, [INDIRECT FIRE] weapons", weapons: "[TIR INDIRECT] · Cibles non-visibles, -1 pour toucher, couvert", weaponsEn: "[INDIRECT FIRE] · Non-visible targets, -1 to hit, target gets cover", ref: "10.07" },
]

const COVER_RULES = [
  { fr: "La cible est dans une zone de terrain avec la caractéristique Couvert", en: "Target is in a terrain feature with the Cover trait" },
  { fr: "L'attaquant ne peut pas tracer de ligne vers la figurine entière sans croiser une zone Couvert", en: "Attacker cannot draw a line to the entire model without crossing a Cover zone" },
  { fr: "Effet : +1 aux jets de sauvegarde d'armure contre les attaques à distance (max 3+)", en: "Effect: +1 to armour save rolls against ranged attacks (max 3+)" },
  { fr: "Les sauvegardes invulnérables ne sont PAS affectées", en: "Invulnerable saves are NOT affected" },
]

const STRATAGEM_TIMING = [
  { name: "Command Re-roll", when: "N'importe quelle phase, après un jet", whenEn: "Any phase, after a roll", cost: "1PC" },
  { name: "Insane Bravery", when: "Phase Commandement — étape Choc de Bataille", whenEn: "Command Phase — Battle-shock step", cost: "1PC" },
  { name: "Epic Challenge", when: "Phase Combat — juste après sélection CHARACTER", whenEn: "Fight Phase — just after CHARACTER selected to fight", cost: "1PC" },
  { name: "Explosives", when: "Phase Tirs — votre tour", whenEn: "Shooting Phase — your turn", cost: "1PC" },
  { name: "Crushing Impact", when: "Phase Charge — après charge MONSTRE/VÉHICULE", whenEn: "Charge Phase — after MONSTER/VEHICLE charges", cost: "1PC" },
  { name: "Fire Overwatch", when: "Fin Phase Mouvement adverse", whenEn: "End of enemy Movement Phase", cost: "1PC" },
  { name: "Rapid Ingress", when: "Fin Phase Mouvement adverse (pas T1)", whenEn: "End of enemy Movement Phase (not T1)", cost: "1PC" },
  { name: "Smokescreen", when: "Début Phase Tirs adverse", whenEn: "Start of enemy Shooting Phase", cost: "1PC" },
  { name: "Heroic Intervention", when: "Fin Phase Charge adverse", whenEn: "End of enemy Charge Phase", cost: "1PC" },
]

export default function ReferencePage() {
  const [activeTab, setActiveTab] = useState("attack")
  const { showFr } = useLanguage()

  const tabs = [
    { id: "attack", label: "Attaque", labelEn: "Attack", icon: "⚔️" },
    { id: "movement", label: "Mouvement", labelEn: "Movement", icon: "👣" },
    { id: "shooting", label: "Tirs", labelEn: "Shooting", icon: "🔫" },
    { id: "terrain", label: "Terrain", labelEn: "Terrain", icon: "🏚️" },
    { id: "stratagems", label: "Strats", labelEn: "Strats", icon: "📜" },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#c9a227]">📋 {showFr ? "Référence Rapide" : "Quick Reference"}</h1>
        <p className="text-[#555570] text-xs mt-1">{showFr ? "Tableaux et séquences de jeu" : "Game tables and sequences"}</p>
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
            <span className="mr-1">{tab.icon}</span>{showFr ? tab.label : tab.labelEn}
          </button>
        ))}
      </div>

      {/* Attack sequence */}
      {activeTab === "attack" && (
        <div className="space-y-4">
          {/* Wound table */}
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Tableau des Blessures — Force vs Résistance" : "Wound Table — Strength vs Toughness"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              <div className="grid grid-cols-[1fr_auto] bg-[#111118] px-3 py-2 border-b border-[#2a2a3a]">
                <span className="text-[#555570] text-xs font-bold uppercase">{showFr ? "Condition" : "Condition"}</span>
                <span className="text-[#555570] text-xs font-bold uppercase">{showFr ? "Jet Requis" : "Required Roll"}</span>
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
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Séquence d'Attaque Complète" : "Full Attack Sequence"}
            </h2>
            <div className="space-y-2">
              {(showFr ? [
                { n: "1", title: "Sélectionner les Armes", ref: "04.01", items: ["Tirs : une ou plusieurs armes à distance", "Combat : une arme de mêlée obligatoire"] },
                { n: "2", title: "Sélectionner les Cibles", ref: "04.02", items: ["Tirs : visible + à portée + non-engagée", "Combat : unités engagées avec la figurine"] },
                { n: "3", title: "Jets pour Toucher", ref: "05.01", items: ["D6 ≥ CT (tirs) ou CC (combat)", "1 non-modifié = toujours raté", "6 non-modifié = coup critique (déclenche [COUPS LÉTAUX] etc.)"] },
                { n: "4", title: "Jets pour Blesser", ref: "05.02", items: ["D6 selon tableau Force vs Résistance", "1 non-modifié = toujours raté", "6 non-modifié = blessure critique (déclenche [BLESSURES DÉVASTATRICES] etc.)"] },
                { n: "5", title: "Jets de Sauvegarde", ref: "05.03", items: ["D6 + PA ≥ Sv = sauvé", "InSv possible à la place (indépendant du PA)", "1 non-modifié = toujours raté", "Allouer aux gardes du corps avant les PERSONNAGES"] },
                { n: "6", title: "Infliger les Dégâts", ref: "05.04", items: ["Résoudre du résultat le plus bas au plus haut", "Figurine perd Blessures = D de l'arme", "0 Blessures = figurine détruite"] },
              ] : [
                { n: "1", title: "Select Weapons", ref: "04.01", items: ["Shooting: one or more ranged weapons", "Fight: one melee weapon (mandatory)"] },
                { n: "2", title: "Select Targets", ref: "04.02", items: ["Shooting: visible + in range + not engaged", "Fight: units engaged with the model"] },
                { n: "3", title: "Hit Rolls", ref: "05.01", items: ["D6 ≥ BS (shooting) or WS (fight)", "Unmodified 1 = always fails", "Unmodified 6 = critical hit (triggers [LETHAL HITS] etc.)"] },
                { n: "4", title: "Wound Rolls", ref: "05.02", items: ["D6 per Strength vs Toughness table", "Unmodified 1 = always fails", "Unmodified 6 = critical wound (triggers [DEVASTATING WOUNDS] etc.)"] },
                { n: "5", title: "Saving Throws", ref: "05.03", items: ["D6 + AP ≥ Sv = saved", "InSv possible instead (AP-independent)", "Unmodified 1 = always fails", "Allocate to bodyguards before CHARACTERS"] },
                { n: "6", title: "Inflict Damage", ref: "05.04", items: ["Resolve from lowest result to highest", "Model loses Wounds = weapon's D", "0 Wounds = model destroyed"] },
              ]).map((step) => (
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
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Mots-clés d'Armes Importants" : "Key Weapon Abilities"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {[
                { kw: "[ASSAUT]", kwEn: "[ASSAULT]", desc: "Peut tirer après avoir avancé", descEn: "Can shoot after advancing" },
                { kw: "[EXPLOSION]", kwEn: "[BLAST]", desc: "Pas sur unités engagées avec amis · +attacks si 6-10 ou 11+ figurines cibles", descEn: "Not vs units engaged with friends · +attacks if 6-10 or 11+ target models" },
                { kw: "[COURTE PORTÉE]", kwEn: "[CLOSE-QUARTERS]", desc: "Peut tirer même si engagée", descEn: "Can shoot even if engaged" },
                { kw: "[COUPS LÉTAUX]", kwEn: "[LETHAL HITS]", desc: "Coup critique = blesse automatiquement (pas de jet pour blesser)", descEn: "Critical hit = auto-wound (no wound roll)" },
                { kw: "[BLESSURES DÉVASTATRICES]", kwEn: "[DEVASTATING WOUNDS]", desc: "Blessure critique = D blessures mortelles directes (pas de save)", descEn: "Critical wound = D mortal wounds (no save)" },
                { kw: "[LOURD]", kwEn: "[HEAVY]", desc: "+1 pour toucher si l'unité est restée immobile", descEn: "+1 to hit if the unit remained stationary" },
                { kw: "[MELTA X]", kwEn: "[MELTA X]", desc: "+X dégâts à demi-portée", descEn: "+X damage at half range" },
                { kw: "[PISTOLET]", kwEn: "[PISTOL]", desc: "Peut tirer si engagée (cibles engagées uniquement)", descEn: "Can shoot if engaged (engaged targets only)" },
                { kw: "[PRÉCISION]", kwEn: "[PRECISION]", desc: "Coup critique = allouer à n'importe quelle figurine (y.c. PERSONNAGE)", descEn: "Critical hit = allocate to any model (incl. CHARACTER)" },
                { kw: "[TIR RAPIDE X]", kwEn: "[RAPID FIRE X]", desc: "+X attaques à demi-portée", descEn: "+X attacks at half range" },
                { kw: "[TIR INDIRECT]", kwEn: "[INDIRECT FIRE]", desc: "Peut cibler des unités non-visibles · -1 pour toucher · couvert pour la cible", descEn: "Can target non-visible units · -1 to hit · target gets cover" },
              ].map((item, i, arr) => (
                <div key={i} className={`flex items-start gap-3 px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <div className="shrink-0 mt-0.5">
                    <span className="text-[#c9a227] font-mono text-xs font-bold">{item.kwEn}</span>
                    {item.kw !== item.kwEn && <span className="text-[#555570] font-mono text-[10px] ml-1">/ {item.kw}</span>}
                  </div>
                  <span className="text-[#8888aa] text-xs">{showFr ? item.desc : item.descEn}</span>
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
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Types de Déplacement" : "Movement Types"}
            </h2>
            <div className="space-y-2">
              {MOVE_TYPES.map((mv) => (
                <div key={mv.ref} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? mv.name : mv.nameEn}</span>
                      <span className="text-[#555570] text-xs">/ {showFr ? mv.nameEn : mv.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#c9a227] font-mono text-sm font-bold">{mv.dist}</span>
                      <span className="text-[#555570] text-xs font-mono">{mv.ref}</span>
                    </div>
                  </div>
                  <p className="text-[#555570] text-xs">{showFr ? "Éligible" : "Eligible"} : {showFr ? mv.eligible : mv.eligibleEn}</p>
                  <p className="text-[#8888aa] text-xs mt-0.5">{showFr ? "Après" : "After"} : {showFr ? mv.after : mv.afterEn}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Cohésion de l'Unité (03.03)" : "Unit Coherency (03.03)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-2">
              {COHERENCY_RULES.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#c9a227] shrink-0 text-sm">✓</span>
                  <div>
                    <span className="text-[#e8e8f0] text-sm font-semibold">{r.rule}</span>
                    <span className="text-[#555570] text-sm"> {showFr ? r.desc : r.descEn}</span>
                  </div>
                </div>
              ))}
              <p className="text-[#8888aa] text-xs pt-1 border-t border-[#2a2a3a]">
                {showFr
                  ? "Si non-cohésion en fin de tour : retirez des figurines jusqu'à la cohésion (figurines retirées = détruites)."
                  : "If not in coherency at end of turn: remove models until coherent (removed models = destroyed)."}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Engagement (03.04)" : "Engagement (03.04)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {ENGAGEMENT.map((r, i) => (
                <div key={i}>
                  <span className="text-[#e8e8f0] text-sm font-semibold">{showFr ? r.rule : r.ruleEn} : </span>
                  <span className="text-[#8888aa] text-sm">{r.descEn && !showFr ? r.descEn : r.desc}</span>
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
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Types de Tirs (Phase de Tirs)" : "Shooting Types (Shooting Phase)"}
            </h2>
            <div className="space-y-2">
              {SHOOTING_TYPES.map((st) => (
                <div key={st.ref} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#e8e8f0] font-semibold text-sm">{showFr ? st.name : st.nameEn}</span>
                      <span className="text-[#555570] text-xs">/ {showFr ? st.nameEn : st.name}</span>
                    </div>
                    <span className="text-[#555570] text-xs font-mono">{st.ref}</span>
                  </div>
                  <p className="text-[#555570] text-xs">{showFr ? "Condition" : "Condition"} : {showFr ? st.condition : st.conditionEn}</p>
                  <p className="text-[#8888aa] text-xs mt-0.5">{showFr ? "Armes" : "Weapons"} : {showFr ? st.weapons : st.weaponsEn}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Tir Instantané (Snap Shooting 15.09)" : "Snap Shooting (15.09)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {showFr ? (
                <>
                  <p className="text-[#8888aa] text-xs">· Une seule unité ennemie visible à 24&quot; max</p>
                  <p className="text-[#8888aa] text-xs">· Touche uniquement sur un 6 non-modifié (ignore CT)</p>
                  <p className="text-[#8888aa] text-xs">· Aucun relancer autorisé</p>
                </>
              ) : (
                <>
                  <p className="text-[#8888aa] text-xs">· One visible enemy unit within 24&quot; max</p>
                  <p className="text-[#8888aa] text-xs">· Hits only on unmodified 6 (ignore BS)</p>
                  <p className="text-[#8888aa] text-xs">· No re-rolls allowed</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Terrain */}
      {activeTab === "terrain" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Catégories de Terrain (13.02)" : "Terrain Categories (13.02)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {(showFr ? [
                { cat: "EXPOSÉ", desc: "Pas de couvert, pas d'entrave", ex: "Cratères, barbelés" },
                { cat: "LÉGER", desc: "Couvert +1 save, pas d'entrave", ex: "Barricades, murs bas" },
                { cat: "DENSE", desc: "Bloque la visibilité, couvert +1 save", ex: "Bâtiments, forêts" },
                { cat: "DIFFICILE", desc: "Ralentit le mouvement (traverse = demi-distance)", ex: "Décombres, rivières" },
                { cat: "INFRANCHISSABLE", desc: "Ne peut pas être traversé", ex: "Falaises, lave" },
              ] : [
                { cat: "OPEN", desc: "No cover, no obstruction", ex: "Craters, barbed wire" },
                { cat: "LIGHT", desc: "Cover +1 save, no obstruction", ex: "Barricades, low walls" },
                { cat: "DENSE", desc: "Blocks visibility, cover +1 save", ex: "Buildings, forests" },
                { cat: "DIFFICULT", desc: "Slows movement (move through = half distance)", ex: "Rubble, rivers" },
                { cat: "IMPASSABLE", desc: "Cannot be moved through", ex: "Cliffs, lava" },
              ]).map((item, i, arr) => (
                <div key={i} className={`px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[#c9a227] font-bold text-xs">{item.cat}</span>
                    <span className="text-[#8888aa] text-xs">{item.desc}</span>
                  </div>
                  <span className="text-[#555570] text-xs italic">{showFr ? "Ex" : "e.g."} : {item.ex}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Bénéfice du Couvert (13.08)" : "Cover Benefit (13.08)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {COVER_RULES.map((r, i) => (
                <p key={i} className="text-[#8888aa] text-xs flex items-start gap-1.5">
                  <span className="text-[#555570] shrink-0">·</span>{showFr ? r.fr : r.en}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Objectifs (14.01)" : "Objectives (14.01)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {showFr ? (
                <>
                  <p className="text-[#8888aa] text-xs">· Zone de contrôle : 3&quot; horizontal + 5&quot; vertical du centre</p>
                  <p className="text-[#8888aa] text-xs">· Contrôlé par le joueur avec le total CO le plus élevé dans la zone</p>
                  <p className="text-[#8888aa] text-xs">· Unités Choquées = CO 0</p>
                  <p className="text-[#8888aa] text-xs">· Capacité &ldquo;Secured&rdquo; : l&apos;objectif reste contrôlé même si l&apos;ennemi a plus de CO</p>
                </>
              ) : (
                <>
                  <p className="text-[#8888aa] text-xs">· Control zone: 3&quot; horizontal + 5&quot; vertical from centre</p>
                  <p className="text-[#8888aa] text-xs">· Controlled by player with highest total OC in the zone</p>
                  <p className="text-[#8888aa] text-xs">· Battle-shocked units = 0 OC</p>
                  <p className="text-[#8888aa] text-xs">· &ldquo;Secured&rdquo; ability: objective stays controlled even if enemy has more OC</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stratagems timing */}
      {activeTab === "stratagems" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Timing des Stratagèmes de Base" : "Core Stratagem Timing"}
            </h2>
            <div className="space-y-2">
              {STRATAGEM_TIMING.map((s, i) => (
                <div key={i} className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#e8e8f0] font-semibold text-sm">{s.name}</span>
                    <span className="text-[#c9a227] font-bold text-xs font-mono">{s.cost}</span>
                  </div>
                  <p className="text-[#555570] text-xs">{showFr ? s.when : s.whenEn}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Règles des Stratagèmes (15.01)" : "Stratagem Rules (15.01)"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg p-3 space-y-1.5">
              {showFr ? (
                <>
                  <p className="text-[#8888aa] text-xs">· Max 1 fois le même stratagème par phase par joueur</p>
                  <p className="text-[#8888aa] text-xs">· Max 1 stratagème ciblant la même unité par phase</p>
                  <p className="text-[#8888aa] text-xs">· Impossible de cibler des unités Choquées</p>
                  <p className="text-[#8888aa] text-xs">· Les deux joueurs gagnent +1 PC en Phase de Commandement</p>
                </>
              ) : (
                <>
                  <p className="text-[#8888aa] text-xs">· Max 1 of the same stratagem per phase per player</p>
                  <p className="text-[#8888aa] text-xs">· Max 1 stratagem targeting the same unit per phase</p>
                  <p className="text-[#8888aa] text-xs">· Cannot target Battle-shocked units</p>
                  <p className="text-[#8888aa] text-xs">· Both players gain +1 CP in the Command Phase</p>
                </>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-[#c9a227] text-xs uppercase tracking-widest font-bold mb-2">
              {showFr ? "Capacités Spéciales de Référence" : "Reference Special Abilities"}
            </h2>
            <div className="bg-[#161620] border border-[#2a2a3a] rounded-lg overflow-hidden">
              {(showFr ? [
                { cap: "FRAPPE EN PREMIER", capEn: "FIGHTS FIRST", desc: "Combat avant les autres unités (accordé aux chargeurs)" },
                { cap: "FRAPPE EN DERNIER", capEn: "FIGHTS LAST", desc: "Combat après les autres unités" },
                { cap: "FRAPPE EN PROFONDEUR", capEn: "DEEP STRIKE", desc: "Peut être placé en réserves stratégiques au lieu du déploiement" },
                { cap: "ÉCLAIREURS X", capEn: "SCOUTS X", desc: "Mouvement de X\" avant le premier tour de bataille" },
                { cap: "OPÉRATEUR SOLITAIRE", capEn: "LONE OPERATIVE", desc: "Ne peut pas être ciblé à distance sauf si cible éligible la plus proche" },
              ] : [
                { cap: "FIGHTS FIRST", capEn: "FRAPPE EN PREMIER", desc: "Fights before other units (granted to charging units)" },
                { cap: "FIGHTS LAST", capEn: "FRAPPE EN DERNIER", desc: "Fights after other units" },
                { cap: "DEEP STRIKE", capEn: "FRAPPE EN PROFONDEUR", desc: "Can be placed in strategic reserves instead of deploying" },
                { cap: "SCOUTS X", capEn: "ÉCLAIREURS X", desc: "Move X\" before the first battle round" },
                { cap: "LONE OPERATIVE", capEn: "OPÉRATEUR SOLITAIRE", desc: "Cannot be targeted at range unless nearest eligible target" },
              ]).map((item, i, arr) => (
                <div key={i} className={`px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-[#2a2a3a]" : ""}`}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="text-[#c9a227] font-bold text-xs">{item.cap}</div>
                    <div className="text-[#555570] text-[10px]">/ {item.capEn}</div>
                  </div>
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
