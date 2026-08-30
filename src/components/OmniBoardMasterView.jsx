import React, { useState } from 'react';
import { 
  Shield, Flame, Zap, Award, Layers, Eye, RefreshCw, 
  ChevronUp, ChevronDown, Cpu, Dices, Users, Crown, Compass, BookOpen
} from 'lucide-react';
import { 
  KETHRAVAL_PALETTE, CELESTIAL_EVENTS, SEVEN_FORCE_ELEMENTS, 
  LOOM_FAMILY_LANES, TOKENS_CATALOG 
} from '../data/omniBoardData';

export default function OmniBoardMasterView({ soundEnabled = true, onObjectiveComplete }) {
  // Navigation & View Toggles
  const [activeBoardSide, setActiveBoardSide] = useState('SIDE_A'); // 'SIDE_A' (Vector), 'SIDE_B' (Loom)
  const [showCouncilOverlay, setShowCouncilOverlay] = useState(false);
  const [showRiteTrackModal, setShowRiteTrackModal] = useState(false);
  const [showCelestialDeckModal, setShowCelestialDeckModal] = useState(false);
  const [showReckoningModal, setShowReckoningModal] = useState(false);
  const [automaEnabled, setAutomaEnabled] = useState(false);

  // Live Match State
  const [currentCycle, setCurrentCycle] = useState(1);
  const [activeCelestialIndex, setActiveCelestialIndex] = useState(0); // Card #1 default
  const [concordTeamA, setConcordTeamA] = useState(6);
  const [concordTeamB, setConcordTeamB] = useState(4);
  const [riteWaypoint, setRiteWaypoint] = useState(14);
  const [karmaPoints, setKarmaPoints] = useState(45);
  const [favorTokens, setFavorTokens] = useState(3);
  const [activeAllegiance, setActiveAllegiance] = useState('SOLAR'); // SOLAR, LUNAR, NEUTRAL
  const [currentAlliance, setCurrentAlliance] = useState(null);

  // Hero Stats
  const [heroStats, setHeroStats] = useState({
    vitality: 88,
    kinetic: 140,
    arcane: 95,
    level: 12
  });

  // Selected 7-Force Card
  const [selectedElement, setSelectedElement] = useState(SEVEN_FORCE_ELEMENTS[0]);

  // Board Alpha 5x5 State
  const [boardAlpha, setBoardAlpha] = useState(() => {
    const grid = Array(5).fill(null).map(() => Array(5).fill(null));
    grid[2][2] = { type: 'THRONE', label: 'c3 Gold Throne', owner: 'GOLD' };
    grid[0][1] = { type: 'POLYOMINO', label: 'Vitruvian I', owner: 'TEAM_A' };
    return grid;
  });

  // Board Beta 5x5 State
  const [boardBeta, setBoardBeta] = useState(() => {
    const grid = Array(5).fill(null).map(() => Array(5).fill(null));
    grid[2][2] = { type: 'THRONE', label: 'c3 Gold Throne', owner: 'GOLD' };
    grid[3][3] = { type: 'POLYOMINO', label: 'Vitruvian L', owner: 'TEAM_B' };
    return grid;
  });

  // Loom Weave Slots (30 slots total - 5 per family)
  const [weaveSlots, setWeaveSlots] = useState(() => {
    const slots = {};
    LOOM_FAMILY_LANES.forEach(lane => {
      slots[lane.id] = Array(5).fill(null);
    });
    slots['movement'][0] = { title: 'Spatial Shift M001', cost: 2 };
    slots['card'][0] = { title: 'Quantum Wager C014', cost: 3 };
    return slots;
  });

  // Handle Rite Track Spin (1-6 Cast Ring)
  const handleCastRingSpin = () => {
    const roll = Math.floor(Math.random() * 6) + 1;
    let nextWaypoint = riteWaypoint + roll;
    if (nextWaypoint >= 40) {
      nextWaypoint = nextWaypoint % 40;
      setKarmaPoints(prev => prev + 10); // +10 Karma circuit reward
      if (onObjectiveComplete) onObjectiveComplete('obj-rite-circuit');
    }
    setRiteWaypoint(nextWaypoint);
  };

  // Advance Celestial Event Cycle
  const handleNextCelestialCycle = () => {
    setActiveCelestialIndex(prev => (prev + 1) % CELESTIAL_EVENTS.length);
    setCurrentCycle(prev => prev + 1);
  };

  const activeEvent = CELESTIAL_EVENTS[activeCelestialIndex];

  return (
    <div className="space-y-6 pb-12 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* ========================================================================= */}
      {/* TOP HEADER: MASTER INTEGRITY BANNER & VIEW SWITCHERS */}
      {/* ========================================================================= */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs rounded-full font-bold uppercase tracking-wider">
              Omni Board Edition: 100% Integrity
            </span>
            <span className="text-xs font-mono text-slate-400">
              Cycle #{currentCycle} • Solenar Expanse
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight mt-1 flex items-center gap-2">
            THE OMNI BOARD <span className="text-amber-400 font-serif italic">Sovereign Convergence</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Hexagonal Core Rules Engine • 4-Layer Reality Management • 3D Isometric View
          </p>
        </div>

        {/* View Switchers */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveBoardSide('SIDE_A')}
            className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
              activeBoardSide === 'SIDE_A'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Compass className="w-4 h-4" />
            Side A (Vector Side)
          </button>

          <button
            onClick={() => setActiveBoardSide('SIDE_B')}
            className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
              activeBoardSide === 'SIDE_B'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            Side B (Loom Side)
          </button>

          <button
            onClick={() => setShowCouncilOverlay(!showCouncilOverlay)}
            className="px-3 py-2 bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-900 rounded-xl font-mono text-xs font-semibold flex items-center gap-2"
          >
            <Users className="w-4 h-4 text-indigo-400" />
            Council Layer
          </button>

          <button
            onClick={() => setShowRiteTrackModal(!showRiteTrackModal)}
            className="px-3 py-2 bg-amber-950/80 border border-amber-500/30 text-amber-300 hover:bg-amber-900 rounded-xl font-mono text-xs font-semibold flex items-center gap-2"
          >
            <Dices className="w-4 h-4 text-amber-400" />
            Rite Track ({riteWaypoint}/40)
          </button>

          <button
            onClick={() => setShowCelestialDeckModal(!showCelestialDeckModal)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 rounded-xl font-mono text-xs font-semibold flex items-center gap-2"
          >
            <Crown className="w-4 h-4 text-amber-400" />
            Celestial Deck (#${activeEvent.id})
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ACTIVE CELESTIAL BANNER & MATCH STATUS BAR */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-amber-950/60 via-purple-950/60 to-slate-900 border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-mono font-bold text-amber-400 text-lg">
            #{activeEvent.id}
          </div>
          <div>
            <div className="text-xs font-mono text-amber-400 uppercase tracking-widest font-semibold">
              Active Celestial Event
            </div>
            <div className="text-sm font-bold text-slate-100">{activeEvent.name}</div>
            <div className="text-xs text-slate-300 mt-0.5">{activeEvent.summary}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-700/60 pt-3 sm:pt-0 sm:pl-4">
          <div className="text-center">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Karma Ledger</div>
            <div className="text-lg font-extrabold text-amber-400 font-mono">{karmaPoints} pts</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Favor Tokens</div>
            <div className="text-lg font-extrabold text-cyan-400 font-mono">{favorTokens}</div>
          </div>
          <button
            onClick={handleNextCelestialCycle}
            className="px-3 py-1.5 bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Advance Cycle
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. MAIN HUD - PHOENIX SOVEREIGN REALITY VIEW (HERO & 7-FORCE HAND) */}
      {/* ========================================================================= */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-100 uppercase tracking-wider font-mono">
              Main HUD — Phoenix Sovereign View
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Cryptex Hardware Link: <span className="text-emerald-400 font-bold">SYNCHRONIZED (60Hz)</span>
          </div>
        </div>

        {/* Hero Attributes Panel (Top Left / Responsive Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950/80 border border-red-500/30 rounded-xl p-3 flex items-center gap-3">
            <Shield className="w-6 h-6 text-red-400" />
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Vitality</div>
              <div className="text-base font-extrabold text-red-400 font-mono">{heroStats.vitality} / 100</div>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-amber-500/30 rounded-xl p-3 flex items-center gap-3">
            <Zap className="w-6 h-6 text-amber-400" />
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Kinetic Fuel</div>
              <div className="text-base font-extrabold text-amber-400 font-mono">{heroStats.kinetic} KP</div>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-cyan-500/30 rounded-xl p-3 flex items-center gap-3">
            <Flame className="w-6 h-6 text-cyan-400" />
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Arcane Level</div>
              <div className="text-base font-extrabold text-cyan-400 font-mono">Lvl {heroStats.level}</div>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-purple-500/30 rounded-xl p-3 flex items-center gap-3">
            <Award className="w-6 h-6 text-purple-400" />
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Paninian Cards</div>
              <div className="text-base font-extrabold text-purple-400 font-mono">120 Active</div>
            </div>
          </div>
        </div>

        {/* Holographic 7-Force Card Hand Tray (Bottom Tray) */}
        <div>
          <div className="text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider flex items-center justify-between">
            <span>Holographic 7-Force Card Hand (NFC Kinetic Smart Tray)</span>
            <span className="text-amber-400">Selected: {selectedElement.name} ({selectedElement.desc})</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {SEVEN_FORCE_ELEMENTS.map(elem => {
              const isSelected = selectedElement.id === elem.id;
              return (
                <button
                  key={elem.id}
                  onClick={() => setSelectedElement(elem)}
                  className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between h-24 ${
                    isSelected
                      ? 'bg-slate-800 border-amber-400 ring-2 ring-amber-400/30 scale-105 shadow-xl'
                      : 'bg-slate-950/90 border-slate-800 hover:border-slate-700'
                  }`}
                  style={{ borderTopColor: elem.color, borderTopWidth: '3px' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{elem.icon}</span>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">{elem.id.toUpperCase()}</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100">{elem.name}</div>
                    <div className="text-[9px] text-slate-400 truncate">{elem.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SIDE A VIEW: THE VECTOR SIDE (SOVEREIGN'S WAGER & DUAL THRONE) */}
      {/* ========================================================================= */}
      {activeBoardSide === 'SIDE_A' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-lg font-bold text-amber-400 font-mono flex items-center gap-2">
                <Compass className="w-5 h-5" />
                SIDE A — THE VECTOR SIDE
              </h2>
              <p className="text-xs text-slate-400">
                Sovereign’s Wager & Dual Throne Arena • Board Alpha & Beta (5x5) • Concord Track (0–24)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs rounded-lg">
                Vector Token Bank: 30 Tokens
              </span>
            </div>
          </div>

          {/* Concord Track (0–24 Fixed Top Bar) */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-amber-400 font-bold">Team A Concord: {concordTeamA} / 24</span>
              <span className="text-slate-400">Concord Track (0 — 24 Boundary)</span>
              <span className="text-cyan-400 font-bold">Team B Concord: {concordTeamB} / 24</span>
            </div>
            <div className="relative h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-800 flex">
              <div 
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${(concordTeamA / 24) * 100}%` }}
              />
              <div className="flex-1 bg-slate-900" />
              <div 
                className="h-full bg-cyan-500 transition-all"
                style={{ width: `${(concordTeamB / 24) * 100}%` }}
              />
            </div>
          </div>

          {/* Grid Layout: Board Alpha and Board Beta Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* BOARD ALPHA (5x5) */}
            <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-800 pb-2">
                <span className="text-amber-400 font-bold uppercase">Board Alpha (5x5 Vector Grid)</span>
                <span className="text-slate-400">c3 Ascension Gold Throne Center</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 aspect-square max-w-xs mx-auto">
                {boardAlpha.map((row, rIdx) => 
                  row.map((cell, cIdx) => {
                    const isThrone = rIdx === 2 && cIdx === 2;
                    return (
                      <div
                        key={`alpha-${rIdx}-${cIdx}`}
                        className={`border rounded-lg flex flex-col items-center justify-center p-1 font-mono text-[10px] text-center transition-all ${
                          isThrone
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/20 ring-1 ring-amber-400/50'
                            : cell
                            ? 'bg-amber-900/40 border-amber-600 text-amber-200'
                            : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:border-slate-700'
                        }`}
                      >
                        <div>{String.fromCharCode(97 + cIdx)}${rIdx + 1}</div>
                        {isThrone && <Crown className="w-4 h-4 text-amber-400 mt-0.5" />}
                        {cell && !isThrone && <div className="text-[8px] font-bold text-amber-400 mt-0.5">{cell.label}</div>}
                      </div>
                    );
                  })
                )}
              </div>
              {/* Bottom Trays for Board Alpha */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300">
                  Sovereign Crowns: <span className="text-amber-400 font-bold">2 Slots</span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300">
                  Escrow Pot: <span className="text-cyan-400 font-bold">12 Tokens</span>
                </div>
              </div>
            </div>

            {/* BOARD BETA (5x5) */}
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-800 pb-2">
                <span className="text-cyan-400 font-bold uppercase">Board Beta (5x5 Vector Grid)</span>
                <span className="text-slate-400">c3 Ascension Gold Throne Center</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 aspect-square max-w-xs mx-auto">
                {boardBeta.map((row, rIdx) => 
                  row.map((cell, cIdx) => {
                    const isThrone = rIdx === 2 && cIdx === 2;
                    return (
                      <div
                        key={`beta-${rIdx}-${cIdx}`}
                        className={`border rounded-lg flex flex-col items-center justify-center p-1 font-mono text-[10px] text-center transition-all ${
                          isThrone
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/20 ring-1 ring-amber-400/50'
                            : cell
                            ? 'bg-cyan-900/40 border-cyan-600 text-cyan-200'
                            : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:border-slate-700'
                        }`}
                      >
                        <div>{String.fromCharCode(97 + cIdx)}${rIdx + 1}</div>
                        {isThrone && <Crown className="w-4 h-4 text-amber-400 mt-0.5" />}
                        {cell && !isThrone && <div className="text-[8px] font-bold text-cyan-400 mt-0.5">{cell.label}</div>}
                      </div>
                    );
                  })
                )}
              </div>
              {/* Bottom Trays for Board Beta */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300">
                  Modifier / Event Deck: <span className="text-purple-400 font-bold">18 Cards</span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300">
                  Reserve Row: <span className="text-amber-400 font-bold">Cross-Board Shared</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SIDE B VIEW: THE LOOM SIDE (LATTICE: A GAME OF GAMES) */}
      {/* ========================================================================= */}
      {activeBoardSide === 'SIDE_B' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-lg font-bold text-purple-400 font-mono flex items-center gap-2">
                <Layers className="w-5 h-5" />
                SIDE B — THE LOOM SIDE
              </h2>
              <p className="text-xs text-slate-400">
                Lattice: A Game of Games • 6 Family Lanes • 30 Weave Slots • 9x9 Aerie (7x7 Inner Boundary)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs rounded-lg">
                Ember Bank: 60 Embers
              </span>
            </div>
          </div>

          {/* The Loom (6 Family Lanes & 30 Weave Slots) */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              The Loom — 6 Family Lanes (30 Weave Drop Slots)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {LOOM_FAMILY_LANES.map(lane => {
                const colors = KETHRAVAL_PALETTE[lane.colorKey];
                const slots = weaveSlots[lane.id] || [];
                return (
                  <div
                    key={lane.id}
                    className="border rounded-xl p-3 space-y-2"
                    style={{ backgroundColor: `${colors.bg}15`, borderColor: colors.mid }}
                  >
                    <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: `${colors.mid}40` }}>
                      <span className="text-xs font-bold font-mono" style={{ color: colors.accent }}>
                        {lane.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">5 Slots</span>
                    </div>

                    <div className="grid grid-cols-5 gap-1">
                      {slots.map((slot, sIdx) => (
                        <div
                          key={`${lane.id}-slot-${sIdx}`}
                          className="h-14 border border-dashed rounded-lg flex flex-col items-center justify-center p-1 text-center font-mono text-[9px]"
                          style={{ borderColor: colors.mid, backgroundColor: slot ? `${colors.mid}30` : 'transparent' }}
                        >
                          {slot ? (
                            <span className="font-bold text-slate-100 truncate w-full">{slot.title}</span>
                          ) : (
                            <span className="text-slate-500 text-[8px]">Slot #{sIdx + 1}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* The Aerie (9x9 Grid with 7x7 Inner Boundary) */}
          <div className="bg-slate-950 border border-purple-500/30 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs border-b border-slate-800 pb-2">
              <span className="text-purple-400 font-bold uppercase">The Aerie (9x9 Printed / Dashed 7x7 Inner Boundary)</span>
              <span className="text-slate-400">Procedural Generation Panning Bounds</span>
            </div>
            
            <div className="grid grid-cols-9 gap-1 max-w-md mx-auto aspect-square p-2 bg-slate-900/80 rounded-xl border border-slate-800">
              {Array(9).fill(null).map((_, rIdx) => 
                Array(9).fill(null).map((_, cIdx) => {
                  const isInner7x7 = rIdx >= 1 && rIdx <= 7 && cIdx >= 1 && cIdx <= 7;
                  const isCenter = rIdx === 4 && cIdx === 4;
                  return (
                    <div
                      key={`aerie-${rIdx}-${cIdx}`}
                      className={`border rounded flex flex-col items-center justify-center text-[9px] font-mono transition-all ${
                        isCenter
                          ? 'bg-purple-600 text-white font-bold ring-2 ring-purple-400/50'
                          : isInner7x7
                          ? 'bg-slate-900 border-purple-500/40 text-purple-300'
                          : 'bg-slate-950 border-slate-800 text-slate-600'
                      }`}
                    >
                      {isCenter ? 'PHOENON' : `${rIdx + 1},${cIdx + 1}`}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. COUNCIL LAYER OVERLAY (MODAL / INLINE VIEW) */}
      {/* ========================================================================= */}
      {showCouncilOverlay && (
        <div className="bg-indigo-950/90 border border-indigo-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-indigo-800/80 pb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-indigo-200 uppercase font-mono">
                Council Layer — Hidden Allegiance & Accusation Chamber
              </h3>
            </div>
            <button
              onClick={() => setShowCouncilOverlay(false)}
              className="text-xs font-mono text-indigo-300 hover:text-white px-2 py-1 bg-indigo-900/60 rounded-lg"
            >
              Close Overlay
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Secret Allegiance Selection */}
            <div className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 space-y-3">
              <div className="text-xs font-mono text-indigo-300 font-bold uppercase">1. Secret Allegiance</div>
              <div className="flex flex-col gap-2">
                {['SOLAR', 'LUNAR', 'NEUTRAL'].map(alg => (
                  <button
                    key={alg}
                    onClick={() => setActiveAllegiance(alg)}
                    className={`px-3 py-2 rounded-lg font-mono text-xs font-bold transition-all text-left flex items-center justify-between ${
                      activeAllegiance === alg
                        ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-400/40'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{alg} Faction</span>
                    {activeAllegiance === alg && <span>ACTIVE</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Alliance Declaration */}
            <div className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 space-y-3">
              <div className="text-xs font-mono text-indigo-300 font-bold uppercase">2. Alliance Management</div>
              <p className="text-xs text-slate-400">
                Allied players vote as a single bloc. Costs 1 Favor to break unilaterally.
              </p>
              <button
                onClick={() => setCurrentAlliance(currentAlliance ? null : 'PLAYER_2_BUILDER')}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-mono text-xs font-bold"
              >
                {currentAlliance ? 'Break Alliance (-1 Favor)' : 'Declare Alliance with Player 2'}
              </button>
            </div>

            {/* Accusation & Voting */}
            <div className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 space-y-3">
              <div className="text-xs font-mono text-indigo-300 font-bold uppercase">3. Accusations & Calls</div>
              <p className="text-xs text-slate-400">
                Correct Accusation halves target vote weight. Wrong guess skips next council action.
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => alert('Accusation Submitted: Correct guess halves target vote weight!')}
                  className="flex-1 py-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg font-mono text-xs font-bold"
                >
                  Accuse
                </button>
                <button 
                  onClick={() => alert('Cycle Vote Called: Majority decides tie-breaks.')}
                  className="flex-1 py-2 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg font-mono text-xs font-bold"
                >
                  Call Vote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. RITE TRACK 3D INTERACTIVE SIMULATION MODAL */}
      {/* ========================================================================= */}
      {showRiteTrackModal && (
        <div className="bg-amber-950/90 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-amber-800/80 pb-3">
            <div className="flex items-center gap-2">
              <Dices className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-amber-200 uppercase font-mono">
                Rite Track — Casting Instrument Physics Simulation
              </h3>
            </div>
            <button
              onClick={() => setShowRiteTrackModal(false)}
              className="text-xs font-mono text-amber-300 hover:text-white px-2 py-1 bg-amber-900/60 rounded-lg"
            >
              Close
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-950/90 p-4 rounded-xl border border-amber-500/30">
            <div className="text-center space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Casting Instrument</div>
              <button
                onClick={handleCastRingSpin}
                className="w-32 h-32 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 text-slate-950 font-extrabold font-mono text-lg shadow-xl shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center gap-1 mx-auto border-4 border-amber-300"
              >
                <Dices className="w-8 h-8" />
                <span>SPIN CAST</span>
                <span className="text-[10px] text-slate-900">1 - 6 Distance</span>
              </button>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-amber-400 font-bold">Draw Wand Position: Waypoint #{riteWaypoint} / 40</span>
                <span className="text-emerald-400 font-bold">+10 Karma per Circuit</span>
              </div>

              {/* 40-Waypoint Step Track Visualization */}
              <div className="grid grid-cols-10 gap-1.5">
                {Array(40).fill(null).map((_, idx) => {
                  const isActive = idx + 1 === riteWaypoint;
                  return (
                    <div
                      key={`wp-${idx}`}
                      className={`h-8 rounded-lg flex items-center justify-center font-mono text-[9px] border transition-all ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 font-extrabold border-amber-300 scale-110 shadow-lg shadow-amber-400/50'
                          : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. CELESTIAL DECK DRAWER MODAL */}
      {/* ========================================================================= */}
      {showCelestialDeckModal && (
        <div className="bg-slate-900/95 border border-slate-700 rounded-2xl p-5 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-slate-100 uppercase font-mono">
                Celestial Deck Manifest (All 24 Verified Events)
              </h3>
            </div>
            <button
              onClick={() => setShowCelestialDeckModal(false)}
              className="text-xs font-mono text-slate-300 hover:text-white px-2 py-1 bg-slate-800 rounded-lg"
            >
              Close Manifest
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-2">
            {CELESTIAL_EVENTS.map(event => {
              const isActive = event.id === activeEvent.id;
              return (
                <div
                  key={event.id}
                  onClick={() => setActiveCelestialIndex(event.id - 1)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/20 border-amber-400 ring-1 ring-amber-400'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold text-amber-400 mb-1">
                    <span>Card #{event.id}</span>
                    {isActive && <span className="text-[10px] bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded">ACTIVE</span>}
                  </div>
                  <div className="text-xs font-bold text-slate-100">{event.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1 leading-snug">{event.summary}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
