import React, { useState } from 'react';
import { 
  Shield, Flame, Zap, Award, Layers, Eye, RefreshCw, 
  ChevronUp, ChevronDown, Cpu, Dices, Users, Crown, Compass, BookOpen,
  Swords, Activity, Check, X, CircleSlash
} from 'lucide-react';
import { 
  KETHRAVAL_PALETTE, CELESTIAL_EVENTS, SEVEN_FORCE_ELEMENTS, 
  LOOM_FAMILY_LANES, TOKENS_CATALOG 
} from '../data/omniBoardData';

export default function OmniBoardMasterView({ soundEnabled = true, onObjectiveComplete }) {
  // Navigation & View Toggles
  const [activeBoardSide, setActiveBoardSide] = useState('SIDE_A'); // 'SIDE_A' (Vector), 'SIDE_B' (Loom)
  const [showCouncilOverlay, setShowCouncilOverlay] = useState(true);
  const [showRiteTrackModal, setShowRiteTrackModal] = useState(false);
  const [showCelestialDeckModal, setShowCelestialDeckModal] = useState(false);
  const [automaEnabled, setAutomaEnabled] = useState(false);

  // Live Match State
  const [currentCycle, setCurrentCycle] = useState(1);
  const [activeCelestialIndex, setActiveCelestialIndex] = useState(0); // Card #1 default
  const [concordTeamA, setConcordTeamA] = useState(75);
  const [concordTeamB, setConcordTeamB] = useState(85);
  const [riteWaypoint, setRiteWaypoint] = useState(14);
  const [karmaPoints, setKarmaPoints] = useState(45);
  const [favorTokens, setFavorTokens] = useState(3);
  const [activeAllegiance, setActiveAllegiance] = useState('SOLAR'); // SOLAR, LUNAR, NEUTRAL

  // Hero Stats (matching attached mockup)
  const [heroStats] = useState({
    name: 'PHOENIX ARCHON',
    hp: 96,
    atk: 57,
    def: 33,
    dep: 38,
    level: 12
  });

  // Selected 7-Force Card
  const [selectedElement, setSelectedElement] = useState(SEVEN_FORCE_ELEMENTS[0]);

  // Handle Rite Track Spin (1-6 Cast Ring)
  const handleCastRingSpin = () => {
    const roll = Math.floor(Math.random() * 6) + 1;
    let nextWaypoint = riteWaypoint + roll;
    if (nextWaypoint >= 40) {
      nextWaypoint = nextWaypoint % 40;
      setKarmaPoints(prev => prev + 10);
      if (onObjectiveComplete) onObjectiveComplete('obj-rite-circuit');
    }
    setRiteWaypoint(nextWaypoint);
  };

  const activeEvent = CELESTIAL_EVENTS[activeCelestialIndex];

  return (
    <div className="space-y-6 pb-12 font-sans selection:bg-amber-500 selection:text-slate-950 bg-slate-950 p-4 rounded-3xl border border-slate-800/80 shadow-2xl text-slate-100">
      
      {/* ========================================================================= */}
      {/* TOP REALITY BAR: HERO ATTRIBUTES (LEFT), CONCORD TRACK (CENTER), 3D RITE (RIGHT) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        
        {/* 1. HERO ATTRIBUTES STATUS (Top Left Panel) */}
        <div className="lg:col-span-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md shadow-xl">
          <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest border-b border-slate-800/80 pb-1.5 flex items-center justify-between">
            <span>HERO ATTRIBUTES STATUS</span>
            <span className="text-amber-400 font-bold">LVL {heroStats.level}</span>
          </div>

          <div className="flex items-center gap-3 my-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-cyan-500 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-xl">
                👤
              </div>
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">HP</span>
                <span className="text-cyan-300 font-bold">{heroStats.hp}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-cyan-400" style={{ width: `${heroStats.hp}%` }} />
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">ATK</span>
                <span className="text-amber-400 font-bold">{heroStats.atk}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-amber-400" style={{ width: `${(heroStats.atk / 100) * 100}%` }} />
              </div>
            </div>
          </div>

          {/* Quick Abilities Row */}
          <div className="border-t border-slate-800/80 pt-2">
            <div className="text-[9px] font-mono text-slate-400 uppercase mb-1">Abilities Quick-Select</div>
            <div className="flex items-center gap-1.5">
              {[
                { icon: Shield, color: 'text-cyan-400', label: 'Aegis' },
                { icon: Flame, color: 'text-amber-400', label: 'Rising' },
                { icon: Zap, color: 'text-purple-400', label: 'Burst' },
                { icon: Swords, color: 'text-red-400', label: 'Strike' },
                { icon: Crown, color: 'text-emerald-400', label: 'Decree' }
              ].map((ab, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-400/50 flex items-center justify-center transition-all group"
                  title={ab.label}
                >
                  <ab.icon className={`w-4 h-4 ${ab.color} group-hover:scale-110 transition-transform`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. CONCORD TRACK (Top Center Panel) */}
        <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md shadow-xl space-y-3">
          <div className="text-center">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">
              CONCORD TRACK (0 — 24 BOUNDARY)
            </span>
          </div>

          {/* Dual Team Progress Bar */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span className="text-cyan-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                TEAM A: {concordTeamA}%
              </span>
              <span className="text-red-400 flex items-center gap-1">
                TEAM B: {concordTeamB}%
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              </span>
            </div>

            <div className="relative h-6 bg-slate-900 rounded-full overflow-hidden border border-slate-800 flex items-center p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-l-full transition-all flex items-center justify-end pr-2 text-[9px] font-mono text-slate-950 font-bold"
                style={{ width: `${concordTeamA / 2}%` }}
              >
                20%
              </div>
              <div className="flex-1" />
              <div 
                className="h-full bg-gradient-to-l from-red-500 to-orange-500 rounded-r-full transition-all flex items-center justify-start pl-2 text-[9px] font-mono text-slate-950 font-bold"
                style={{ width: `${concordTeamB / 2}%` }}
              >
                40%
              </div>
            </div>
          </div>

          {/* Mode Controls */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              onClick={() => setActiveBoardSide('SIDE_A')}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeBoardSide === 'SIDE_A'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Side A (Vector)
            </button>

            <button
              onClick={() => setActiveBoardSide('SIDE_B')}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeBoardSide === 'SIDE_B'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Side B (Loom)
            </button>
          </div>
        </div>

        {/* 3. 3D RITE TRACK EMBLEM (Top Right Panel) */}
        <div className="lg:col-span-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-between backdrop-blur-md shadow-xl">
          <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest border-b border-slate-800/80 pb-1.5 w-full text-center">
            3D RITE TRACK ({riteWaypoint}/40)
          </div>

          <div className="relative my-2">
            <button
              onClick={handleCastRingSpin}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-600 via-purple-600 to-cyan-500 p-1 shadow-xl shadow-amber-500/20 hover:scale-105 transition-transform flex items-center justify-center group"
            >
              <div className="w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center border border-amber-400/40">
                <Dices className="w-6 h-6 text-amber-400 group-hover:rotate-45 transition-transform" />
                <span className="text-[9px] font-mono text-slate-300 font-bold mt-0.5">SPIN CAST</span>
              </div>
            </button>
          </div>

          <div className="text-[10px] font-mono text-amber-400 text-center font-semibold">
            Cast Ring (1–6 Distance) • +10 Karma Circuit
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* CENTER ARENA: HEXAGONAL VECTOR BOARDS WITH c3 GOLD ASCENSION THRONE & COUNCIL OVERLAY */}
      {/* ========================================================================= */}
      <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden min-h-[460px] flex flex-col justify-between">
        
        {/* Background Grid Pattern Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

        {/* Arena Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div>
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
              <Crown className="w-4 h-4" />
              THE OMNI BOARD — SOVEREIGN REALITY MATRIX
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              Dual 5x5 Hexagonal Tableau • Sized for Vitruvian Polyominoes & Non-Adjacency Laws
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCouncilOverlay(!showCouncilOverlay)}
              className="px-3 py-1.5 bg-indigo-950 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-900 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              Toggle Council Window
            </button>
          </div>
        </div>

        {/* ARENA CONTENT: DUAL 5x5 HEXAGONAL BOARDS & GOLD THRONE */}
        <div className="relative z-10 my-6 flex flex-col lg:flex-row items-center justify-center gap-8">
          
          {/* BOARD ALPHA (LEFT 5x5 HEXAGONAL GRID) */}
          <div className="flex-1 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4 shadow-xl">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase mb-3 text-center">
              Board Alpha (5x5 Hex Tableau)
            </div>
            
            <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
              {Array(25).fill(null).map((_, idx) => {
                const col = String.fromCharCode(97 + (idx % 5));
                const row = Math.floor(idx / 5) + 1;
                const isCenter = col === 'c' && row === 3;

                return (
                  <div
                    key={`alpha-hex-${idx}`}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 font-mono text-[10px] transition-all cursor-pointer ${
                      isCenter
                        ? 'bg-gradient-to-tr from-amber-600/30 to-yellow-400/20 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/20 ring-2 ring-amber-400/40'
                        : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-cyan-400/60 hover:text-cyan-300'
                    }`}
                  >
                    <span>{col}{row}</span>
                    {isCenter && <Crown className="w-3.5 h-3.5 text-amber-400 mt-0.5 animate-bounce" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CENTER 3D GOLD ASCENSION THRONE EMBLEM */}
          <div className="flex flex-col items-center justify-center p-4 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 rounded-2xl shadow-xl shadow-amber-500/10 max-w-[180px]">
            <div className="w-20 h-24 bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-200 rounded-2xl flex flex-col items-center justify-center shadow-2xl shadow-amber-500/40 border-2 border-amber-200">
              <Crown className="w-10 h-10 text-slate-950" />
              <span className="text-[10px] font-extrabold font-mono text-slate-950 uppercase mt-1">c3 Throne</span>
            </div>
            <div className="text-xs font-mono text-amber-400 font-bold mt-2 text-center">
              c3 Ascension Throne
            </div>
            <div className="text-[9px] text-slate-400 text-center mt-0.5">
              Exact Board Center Claim Point
            </div>
          </div>

          {/* BOARD BETA (RIGHT 5x5 HEXAGONAL GRID) */}
          <div className="flex-1 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4 shadow-xl">
            <div className="text-[10px] font-mono text-red-400 font-bold uppercase mb-3 text-center">
              Board Beta (5x5 Hex Tableau)
            </div>

            <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
              {Array(25).fill(null).map((_, idx) => {
                const col = String.fromCharCode(97 + (idx % 5));
                const row = Math.floor(idx / 5) + 1;
                const isCenter = col === 'c' && row === 3;

                return (
                  <div
                    key={`beta-hex-${idx}`}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 font-mono text-[10px] transition-all cursor-pointer ${
                      isCenter
                        ? 'bg-gradient-to-tr from-amber-600/30 to-yellow-400/20 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/20 ring-2 ring-amber-400/40'
                        : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-red-400/60 hover:text-red-300'
                    }`}
                  >
                    <span>{col}{row}</span>
                    {isCenter && <Crown className="w-3.5 h-3.5 text-amber-400 mt-0.5 animate-bounce" />}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* FLOATING COUNCIL VOTING OVERLAY WINDOW (Matching Attached Mockup) */}
        {showCouncilOverlay && (
          <div className="absolute right-6 top-16 z-30 w-72 bg-slate-950/95 border border-cyan-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-cyan-400" />
                COUNCIL VOTING OVERLAY
              </span>
              <button 
                onClick={() => setShowCouncilOverlay(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold">
              Dynamic Voting Polls
            </div>

            {/* Voting Option Bars */}
            <div className="space-y-2 font-mono text-xs">
              <div>
                <div className="flex justify-between text-cyan-300 mb-1 font-bold">
                  <span>Option A (Solar)</span>
                  <span>47%</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-cyan-400" style={{ width: '47%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-red-400 mb-1 font-bold">
                  <span>Option B (Lunar)</span>
                  <span>27%</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-red-400" style={{ width: '27%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Option C (Neutral)</span>
                  <span>0%</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-slate-600" style={{ width: '0%' }} />
                </div>
              </div>
            </div>

            {/* Vote Control Buttons (Aye / Nay / Abstain) */}
            <div className="grid grid-cols-3 gap-1.5 pt-2">
              <button className="py-1.5 bg-cyan-600/30 border border-cyan-500/50 hover:bg-cyan-600 text-cyan-200 rounded-lg text-xs font-mono font-bold">
                Aye
              </button>
              <button className="py-1.5 bg-red-600/30 border border-red-500/50 hover:bg-red-600 text-red-200 rounded-lg text-xs font-mono font-bold">
                Nay
              </button>
              <button className="py-1.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono font-bold">
                Abstain
              </button>
            </div>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* BOTTOM TRAY: 7-FORCE CARD TRAY (GLOWING HOLOGRAPHIC SMART CARDS) */}
      {/* ========================================================================= */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-3">
        <div className="text-center font-mono text-xs font-bold text-slate-300 uppercase tracking-widest border-b border-slate-800/80 pb-2">
          7-FORCE CARD TRAY (NFC KINETIC HOLOGRAPHIC SMART TRAY)
        </div>

        {/* 7 Glowing Holographic Cards (Matching Attached Mockup) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { id: 'phanta', name: 'PHANTA', color: '#ec4899', bg: 'from-pink-950/80', border: 'border-pink-500', text: 'text-pink-400', icon: '✨' },
            { id: 'aether', name: 'AETHER', color: '#06b6d4', bg: 'from-cyan-950/80', border: 'border-cyan-500', text: 'text-cyan-400', icon: '⚛️' },
            { id: 'dynamo', name: 'DYNAMO', color: '#f59e0b', bg: 'from-amber-950/80', border: 'border-amber-500', text: 'text-amber-400', icon: '⚡' },
            { id: 'valor', name: 'VALOR', color: '#ef4444', bg: 'from-red-950/80', border: 'border-red-500', text: 'text-red-400', icon: '🦅' },
            { id: 'echo', name: 'ECHO', color: '#8b5cf6', bg: 'from-purple-950/80', border: 'border-purple-500', text: 'text-purple-400', icon: '🌀' },
            { id: 'gravity', name: 'GRAVITY', color: '#64748b', bg: 'from-slate-900', border: 'border-slate-500', text: 'text-slate-300', icon: '🪐' },
            { id: 'quantum', name: 'QUANTUM', color: '#10b981', bg: 'from-emerald-950/80', border: 'border-emerald-500', text: 'text-emerald-400', icon: '🌌' }
          ].map(card => {
            const isSelected = selectedElement.id === card.id;
            return (
              <button
                key={card.id}
                onClick={() => setSelectedElement(SEVEN_FORCE_ELEMENTS.find(e => e.id === card.id) || SEVEN_FORCE_ELEMENTS[0])}
                className={`h-36 rounded-2xl border-2 p-3 bg-gradient-to-b ${card.bg} to-slate-950 flex flex-col justify-between transition-all text-left shadow-xl ${
                  card.border
                } ${isSelected ? 'ring-4 ring-amber-400/50 scale-105 shadow-2xl' : 'hover:scale-102 opacity-90 hover:opacity-100'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl">{card.icon}</span>
                  <span className={`text-[9px] font-mono font-bold ${card.text}`}>NFC LINKED</span>
                </div>
                <div className="space-y-1">
                  <div className={`text-xs font-black font-mono tracking-wider ${card.text}`}>
                    {card.name}
                  </div>
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full" style={{ backgroundColor: card.color, width: '80%' }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
