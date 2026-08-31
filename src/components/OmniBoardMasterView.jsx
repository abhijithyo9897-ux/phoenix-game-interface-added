import React, { useState, useEffect } from 'react';
import { 
  Shield, Flame, Zap, Award, Layers, Eye, RefreshCw, 
  ChevronUp, ChevronDown, Cpu, Dices, Users, Crown, Compass, BookOpen,
  Swords, Activity, Check, X, CircleSlash, Sparkles, Radio, Trophy,
  Play, RotateCcw, AlertTriangle, ArrowRight, Star, Heart, Gauge
} from 'lucide-react';
import { 
  KETHRAVAL_PALETTE, CELESTIAL_EVENTS, SEVEN_FORCE_ELEMENTS, 
  LOOM_FAMILY_LANES, TOKENS_CATALOG 
} from '../data/omniBoardData';
import { soundFx } from './SoundController';

export default function OmniBoardMasterView({ soundEnabled = true, onObjectiveComplete }) {
  // Navigation & View Toggles
  const [activeBoardSide, setActiveBoardSide] = useState('SIDE_A'); // 'SIDE_A' (Vector), 'SIDE_B' (Loom)
  const [showCouncilOverlay, setShowCouncilOverlay] = useState(true);
  const [showRiteTrackModal, setShowRiteTrackModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);

  // Live Match State
  const [currentCycle, setCurrentCycle] = useState(1);
  const [activeCelestialIndex, setActiveCelestialIndex] = useState(0); // Card #1 default
  const [concordTeamA, setConcordTeamA] = useState(75);
  const [concordTeamB, setConcordTeamB] = useState(85);
  const [riteWaypoint, setRiteWaypoint] = useState(14); // 14/40 matching reference
  const [karmaPoints, setKarmaPoints] = useState(45);
  const [favorTokens, setFavorTokens] = useState(3);
  const [activeAllegiance, setActiveAllegiance] = useState('SOLAR'); // SOLAR, LUNAR, NEUTRAL

  // Hero Attributes State (HP: 96, ATK: 57, DEF: 33, DEP: 38 - matching reference image)
  const [heroStats, setHeroStats] = useState({
    name: 'KAELEN VANCE',
    hp: 96,
    maxHp: 100,
    atk: 57,
    def: 33,
    dep: 38,
    level: 48
  });

  // Ability Cooldown / Active State
  const [activeAbility, setActiveAbility] = useState(null);
  const [abilityMessage, setAbilityMessage] = useState('');

  // Selected 7-Force Card from Tray
  const [selectedCardId, setSelectedCardId] = useState('phanta');

  // Hex Board Ownership State (5x5 Alpha + 5x5 Beta)
  const [hexGridState, setHexGridState] = useState(() => {
    const initialState = {};
    const cols = ['a', 'b', 'c', 'd', 'e'];
    
    ['alpha', 'beta'].forEach(board => {
      cols.forEach(col => {
        for (let row = 1; row <= 5; row++) {
          const key = `${board}-${col}${row}`;
          let owner = 'neutral';
          let nodeType = 'standard';

          if (col === 'c' && row === 3) {
            nodeType = 'throne-conduit';
          } else if ((col === 'a' && row === 1) || (col === 'e' && row === 5)) {
            nodeType = 'power-node';
          } else if (col === 'b' && row === 2) {
            nodeType = 'catalyst';
          }

          if (board === 'alpha' && (key === 'alpha-a1' || key === 'alpha-b2' || key === 'alpha-c2' || key === 'alpha-a3')) {
            owner = 'teamA';
          } else if (board === 'beta' && (key === 'beta-e5' || key === 'beta-d4' || key === 'beta-c4' || key === 'beta-e3')) {
            owner = 'teamB';
          }

          initialState[key] = { owner, nodeType, element: null, power: 10 };
        }
      });
    });
    return initialState;
  });

  // c3 Ascension Throne State ('unclaimed', 'teamA', 'teamB')
  const [throneOwner, setThroneOwner] = useState('unclaimed');

  // Toast Notifier
  const [toastMessage, setToastMessage] = useState('SOVEREIGN MATRIX INITIALIZED • AAA GRAPHICS ONLINE');

  // Council Voting Poll State (Matching Reference Screenshot: Option A 47%, Option B 27%, Option C 0%)
  const [votingPolls, setVotingPolls] = useState({
    optionA: 47,
    optionB: 27,
    optionC: 0,
    totalVotes: 142,
    playerVoted: null
  });

  // Sound helper
  const triggerSound = (type) => {
    if (!soundEnabled) return;
    if (type === 'click') soundFx.playClick();
    if (type === 'spin') soundFx.playCryptexSpin();
    if (type === 'success') soundFx.playCompileSuccess();
    if (type === 'alert') soundFx.playTensionAlert();
    if (type === 'victory') soundFx.playVictoryChime();
  };

  // Toast helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  // Handle Rite Track Spin
  const handleCastRingSpin = () => {
    triggerSound('spin');
    const roll = Math.floor(Math.random() * 6) + 1;
    let nextWaypoint = riteWaypoint + roll;

    if (nextWaypoint >= 40) {
      nextWaypoint = nextWaypoint % 40;
      setKarmaPoints(prev => prev + 10);
      triggerSound('victory');
      if (onObjectiveComplete) onObjectiveComplete('obj-rite-circuit');
      showToast(`RITE CIRCUIT COMPLETED! +10 KARMA GAINED (WAYPOINT ${nextWaypoint}/40)`);
    } else {
      showToast(`SPIN CAST ROLLED ${roll}! ADVANCED TO RITE WAYPOINT ${nextWaypoint}/40`);
    }

    setRiteWaypoint(nextWaypoint);

    if (roll % 2 !== 0) {
      const nextIndex = (activeCelestialIndex + 1) % CELESTIAL_EVENTS.length;
      setActiveCelestialIndex(nextIndex);
    }
  };

  // Handle Hex Tile Click
  const handleHexClick = (boardKey, col, row) => {
    const tileKey = `${boardKey}-${col}${row}`;
    triggerSound('click');

    if (col === 'c' && row === 3) {
      if (throneOwner === 'teamA') {
        setThroneOwner('teamB');
        showToast('c3 ASCENSION THRONE CLAIMED BY TEAM B!');
      } else {
        setThroneOwner('teamA');
        showToast('c3 ASCENSION THRONE CLAIMED BY TEAM A! +15% CONCORD');
        setConcordTeamA(prev => Math.min(100, prev + 10));
      }
      triggerSound('success');
      return;
    }

    setHexGridState(prev => {
      const currentOwner = prev[tileKey]?.owner || 'neutral';
      let nextOwner = 'teamA';
      if (currentOwner === 'teamA') nextOwner = 'teamB';
      else if (currentOwner === 'teamB') nextOwner = 'neutral';

      return {
        ...prev,
        [tileKey]: {
          ...prev[tileKey],
          owner: nextOwner,
          element: selectedCardId
        }
      };
    });

    const card = SEVEN_FORCE_ELEMENTS.find(e => e.id === selectedCardId);
    showToast(`HEX ${boardKey.toUpperCase()} ${col.toUpperCase()}${row} ATTACHED WITH ${card?.name.toUpperCase() || 'FORCE'}!`);
  };

  // Handle Council Voting
  const handleVote = (voteType) => {
    triggerSound('click');
    setVotingPolls(prev => {
      let nextA = prev.optionA;
      let nextB = prev.optionB;
      let nextC = prev.optionC;

      if (voteType === 'Aye') {
        nextA = Math.min(100, nextA + 5);
        nextB = Math.max(0, nextB - 2);
        showToast('VOTED AYE: SOLAR CONCORDATE RESOLUTION ADVANCED (+5% OPTION A)');
        setHeroStats(h => ({ ...h, atk: Math.min(99, h.atk + 3) }));
      } else if (voteType === 'Nay') {
        nextB = Math.min(100, nextB + 5);
        nextA = Math.max(0, nextA - 2);
        showToast('VOTED NAY: LUNAR RECKONING RESOLUTION ADVANCED (+5% OPTION B)');
        setConcordTeamB(b => Math.min(100, b + 5));
      } else {
        nextC = Math.min(100, nextC + 5);
        showToast('VOTED ABSTAIN: NEUTRAL ALLIANCE GAINED (+5% OPTION C)');
        setKarmaPoints(k => k + 5);
      }

      return {
        ...prev,
        optionA: nextA,
        optionB: nextB,
        optionC: nextC,
        totalVotes: prev.totalVotes + 1,
        playerVoted: voteType
      };
    });

    triggerSound('success');
  };

  // Handle Ability Click
  const handleAbilityClick = (abLabel) => {
    triggerSound('click');
    setActiveAbility(abLabel);
    if (abLabel === 'Aegis') {
      setHeroStats(h => ({ ...h, def: Math.min(99, h.def + 10) }));
      setAbilityMessage('AEGIS SHIELD ACTIVATED: +10 DEFENSE BURST!');
    } else if (abLabel === 'Rising') {
      setHeroStats(h => ({ ...h, hp: Math.min(100, h.hp + 4) }));
      setAbilityMessage('RISING EMBERS ACTIVATED: +4 HP RESTORED!');
    } else if (abLabel === 'Burst') {
      setHeroStats(h => ({ ...h, atk: Math.min(99, h.atk + 8) }));
      setAbilityMessage('KINETIC BURST ACTIVATED: +8 ATTACK POWER!');
    } else if (abLabel === 'Strike') {
      setConcordTeamA(a => Math.min(100, a + 6));
      setAbilityMessage('SOVEREIGN STRIKE ACTIVATED: +6% TEAM A CONCORD!');
    } else if (abLabel === 'Decree') {
      setKarmaPoints(k => k + 15);
      setAbilityMessage('COUNCIL DECREE ACTIVATED: +15 KARMA POINTS!');
    }

    setTimeout(() => {
      setAbilityMessage('');
      setActiveAbility(null);
    }, 3000);
  };

  const handlePlayCard = (card) => {
    setSelectedCardId(card.id);
    triggerSound('click');
    showToast(`SELECTED ${card.name.toUpperCase()} CARD. CLICK ANY HEX TILE TO ATTACH FORCE!`);
  };

  const activeEvent = CELESTIAL_EVENTS[activeCelestialIndex];
  const selectedCard = SEVEN_FORCE_ELEMENTS.find(e => e.id === selectedCardId) || SEVEN_FORCE_ELEMENTS[0];

  return (
    <div className="space-y-6 pb-12 font-sans selection:bg-amber-500 selection:text-slate-950 bg-slate-950 p-4 sm:p-6 rounded-3xl border border-slate-800/80 shadow-2xl text-slate-100 min-h-[920px]">
      
      {/* Toast Banner */}
      {toastMessage && (
        <div className="bg-gradient-to-r from-amber-500/20 via-cyan-500/20 to-purple-500/20 border border-amber-400/40 rounded-2xl px-4 py-2 flex items-center justify-between text-xs font-mono text-amber-300 shadow-lg animate-pulse">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-400 animate-spin" />
            <span className="font-bold tracking-wider">{toastMessage}</span>
          </div>
          <span className="text-[10px] text-slate-400">AAA GRAPHIC ENGINE: ONLINE</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TOP REALITY BAR: HERO ATTRIBUTES (LEFT), CONCORD TRACK (CENTER), 3D RITE (RIGHT) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        
        {/* 1. HERO ATTRIBUTES STATUS (Top Left Panel - Photorealistic Match) */}
        <div className="lg:col-span-3 bg-slate-900/95 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md shadow-xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest border-b border-slate-800/80 pb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-slate-200 font-extrabold">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              HERO ATTRIBUTES STATUS
            </span>
            <span className="text-amber-400 font-bold bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
              LVL {heroStats.level}
            </span>
          </div>

          {/* Hero Portrait & Attributes Progress Bars */}
          <div className="flex items-center gap-3 my-3">
            
            {/* Photorealistic Sci-Fi Hero Portrait Frame */}
            <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-amber-500 via-cyan-500 to-indigo-600 p-0.5 shadow-xl flex-shrink-0 group overflow-hidden">
              <img 
                src="/assets/hero_portrait.jpg" 
                alt="Sci-Fi Archon Hero" 
                className="w-full h-full object-cover rounded-[10px] group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 rounded-[10px] ring-1 ring-cyan-400/40 pointer-events-none" />
            </div>

            {/* Stats Progress Bars (HP: 96, ATK: 57, DEF: 33, DEP: 38 - Matching Reference) */}
            <div className="flex-1 space-y-1.5 text-xs font-mono">
              
              {/* HP Bar */}
              <div>
                <div className="flex justify-between text-[10px] leading-none mb-0.5">
                  <span className="text-slate-400 font-bold">HP</span>
                  <span className="text-cyan-300 font-extrabold">{heroStats.hp}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-300 shadow-md shadow-cyan-500/50" style={{ width: `${heroStats.hp}%` }} />
                </div>
              </div>

              {/* ATK Bar */}
              <div>
                <div className="flex justify-between text-[10px] leading-none mb-0.5">
                  <span className="text-slate-400 font-bold">ATK</span>
                  <span className="text-amber-400 font-extrabold">{heroStats.atk}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300 shadow-md shadow-amber-500/50" style={{ width: `${(heroStats.atk / 100) * 100}%` }} />
                </div>
              </div>

              {/* DEF Bar */}
              <div>
                <div className="flex justify-between text-[10px] leading-none mb-0.5">
                  <span className="text-slate-400 font-bold">DEF</span>
                  <span className="text-rose-400 font-extrabold">{heroStats.def}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-rose-500 to-red-400 transition-all duration-300 shadow-md shadow-rose-500/50" style={{ width: `${(heroStats.def / 100) * 100}%` }} />
                </div>
              </div>

              {/* DEP Bar */}
              <div>
                <div className="flex justify-between text-[10px] leading-none mb-0.5">
                  <span className="text-slate-400 font-bold">DEP</span>
                  <span className="text-teal-400 font-extrabold">{heroStats.dep}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-300 shadow-md shadow-teal-500/50" style={{ width: `${(heroStats.dep / 100) * 100}%` }} />
                </div>
              </div>

            </div>

          </div>

          {/* Quick Abilities Row & NO WOGANS Tag Badge */}
          <div className="border-t border-slate-800/80 pt-2 space-y-2">
            <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 uppercase">
              <span className="font-bold">ABILITIES</span>
              <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-amber-400 font-extrabold tracking-wider flex items-center gap-1 shadow">
                <Flame className="w-3 h-3 text-amber-400 fill-amber-400" /> NO WOGANS
              </span>
            </div>

            {/* 5 Ability Quick Buttons */}
            <div className="flex items-center gap-1.5">
              {[
                { icon: Shield, color: 'text-cyan-400', label: 'Aegis', title: 'Aegis Defense (+10 DEF)' },
                { icon: Flame, color: 'text-amber-400', label: 'Rising', title: 'Rising Ember (+4 HP)' },
                { icon: Zap, color: 'text-purple-400', label: 'Burst', title: 'Kinetic Burst (+8 ATK)' },
                { icon: Swords, color: 'text-red-400', label: 'Strike', title: 'Sovereign Strike (+6 Concord)' },
                { icon: Crown, color: 'text-emerald-400', label: 'Decree', title: 'Council Decree (+15 Karma)' }
              ].map((ab, i) => (
                <button
                  key={i}
                  onClick={() => handleAbilityClick(ab.label)}
                  className={`flex-1 h-8 rounded-lg bg-slate-950 border flex items-center justify-center transition-all duration-200 group relative ${
                    activeAbility === ab.label
                      ? 'border-amber-400 bg-amber-950/50 ring-2 ring-amber-400/50 shadow-lg'
                      : 'border-slate-800 hover:border-cyan-400/50 hover:bg-slate-900'
                  }`}
                  title={ab.title}
                >
                  <ab.icon className={`w-4 h-4 ${ab.color} group-hover:scale-110 transition-transform`} />
                </button>
              ))}
            </div>

            {abilityMessage && (
              <div className="text-[9px] font-mono text-amber-300 text-center animate-fade-in font-semibold">
                {abilityMessage}
              </div>
            )}
          </div>

        </div>

        {/* 2. CONCORD TRACK (Top Center Panel - Photorealistic Match) */}
        <div className="lg:col-span-6 bg-slate-900/95 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md shadow-xl space-y-3 relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest border-b border-slate-800 pb-1 px-4 inline-block">
              CONCORD TRACK
            </span>
          </div>

          {/* Dual Team Concord Slider Pod */}
          <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4 space-y-3 shadow-inner">
            
            {/* Team Score Headers */}
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-md shadow-cyan-400/50" />
                <span>TEAM A</span>
                <span className="text-xl text-cyan-300 font-black">{concordTeamA}%</span>
              </div>

              <div className="flex items-center gap-2 text-red-400">
                <span className="text-xl text-red-300 font-black">{concordTeamB}%</span>
                <span>TEAM B</span>
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse shadow-md shadow-red-400/50" />
              </div>
            </div>

            {/* Glowing Intertwined Curved Vector SVG Timeline Track */}
            <div className="relative h-14 bg-slate-900/90 rounded-xl border border-slate-800/80 p-1 flex items-center overflow-hidden">
              
              {/* Vector Track Canvas SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 56" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="teamAGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="teamBGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path d="M 10 28 Q 100 12, 200 28 T 390 28" fill="none" stroke="url(#teamAGrad)" strokeWidth="3" />
                <path d="M 10 28 Q 100 44, 200 28 T 390 28" fill="none" stroke="url(#teamBGrad)" strokeWidth="3" />
              </svg>

              {/* Progress Fill Overlays */}
              <div className="relative w-full h-full flex items-center justify-between z-10 px-2">
                
                {/* Team A Progress Fill */}
                <div 
                  className="h-7 bg-gradient-to-r from-cyan-500/80 to-blue-500/90 rounded-l-lg transition-all duration-500 flex items-center justify-start pl-2 text-[10px] font-mono text-slate-950 font-extrabold shadow-lg"
                  style={{ width: `${concordTeamA * 0.45}%` }}
                >
                  Team A
                </div>

                {/* Node Percentage Callouts (20%, 40%, 70%) */}
                <div className="flex items-center gap-6 font-mono text-[9px] font-bold z-20">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-amber-500/60 text-amber-400 shadow-md">
                    20%
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-red-500/60 text-red-400 shadow-md">
                    40%
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-cyan-500/60 text-cyan-300 shadow-md">
                    70%
                  </span>
                </div>

                {/* Team B Progress Fill */}
                <div 
                  className="h-7 bg-gradient-to-l from-red-500/80 to-pink-500/90 rounded-r-lg transition-all duration-500 flex items-center justify-end pr-2 text-[10px] font-mono text-slate-950 font-extrabold shadow-lg"
                  style={{ width: `${concordTeamB * 0.45}%` }}
                >
                  Team B
                </div>

              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>0% BOUNDARY</span>
              <span className="text-amber-400 font-bold">SOVEREIGN BALANCE • CYCLE {currentCycle}</span>
              <span>100% BOUNDARY</span>
            </div>

          </div>

          {/* Mode Controls */}
          <div className="flex items-center justify-between pt-1 font-mono text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setActiveBoardSide('SIDE_A'); triggerSound('click'); }}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  activeBoardSide === 'SIDE_A'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                Side A (Vector)
              </button>

              <button
                onClick={() => { setActiveBoardSide('SIDE_B'); triggerSound('click'); }}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  activeBoardSide === 'SIDE_B'
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Side B (Loom)
              </button>
            </div>

            <button
              onClick={() => {
                setCurrentCycle(c => c + 1);
                setKarmaPoints(k => k + 5);
                showToast(`END OF CYCLE ${currentCycle}! ADVANCED TO CYCLE ${currentCycle + 1} (+5 KARMA)`);
                triggerSound('success');
              }}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-xl font-bold flex items-center gap-1.5 border border-slate-700 shadow"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              End Cycle {currentCycle}
            </button>
          </div>

        </div>

        {/* 3. 3D RITE TRACK EMBLEM (Top Right Panel - Photorealistic Match) */}
        <div className="lg:col-span-3 bg-slate-900/95 border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-between backdrop-blur-md shadow-xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest border-b border-slate-800/80 pb-1.5 w-full text-center flex items-center justify-between">
            <span className="text-slate-200 font-extrabold">3D RITE TRACK</span>
            <span className="text-amber-400 font-bold">{riteWaypoint}/40</span>
          </div>

          {/* Arcane 7-Element Mandala Ring SVG */}
          <div className="relative my-2 w-32 h-32 flex items-center justify-center group">
            
            {/* Outer Rotating Arcane Mandala SVG Ring */}
            <svg className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.8" />
              <polygon points="60,10 100,90 20,90" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.6" />
              <polygon points="60,110 100,30 20,30" fill="none" stroke="#ec4899" strokeWidth="1" opacity="0.6" />
            </svg>

            {/* 7 Color-Coded Elemental Nodes Around Perimeter */}
            {SEVEN_FORCE_ELEMENTS.map((elem, idx) => {
              const angle = (idx * 360) / 7 - 90;
              const rad = (angle * Math.PI) / 180;
              const x = 60 + 44 * Math.cos(rad);
              const y = 60 + 44 * Math.sin(rad);

              return (
                <div
                  key={elem.id}
                  className="absolute w-5 h-5 rounded-full border border-slate-900 shadow-xl flex items-center justify-center text-[8px] cursor-pointer hover:scale-125 transition-transform"
                  style={{
                    left: `${x - 10}px`,
                    top: `${y - 10}px`,
                    backgroundColor: elem.color
                  }}
                  title={`${elem.name}: ${elem.desc}`}
                  onClick={() => handlePlayCard(elem)}
                >
                  <span className="text-slate-950 font-bold">{elem.icon}</span>
                </div>
              );
            })}

            {/* Center Interactive SPIN CAST Button */}
            <button
              onClick={handleCastRingSpin}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 via-purple-600 to-cyan-500 p-0.5 shadow-xl shadow-amber-500/30 hover:scale-110 transition-transform active:scale-95 z-10 flex items-center justify-center"
              title="Click to Spin Cast (1-6 distance) & advance on Rite Circuit"
            >
              <div className="w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center border border-amber-400/60 text-center">
                <Dices className="w-5 h-5 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
                <span className="text-[8px] font-mono text-slate-200 font-extrabold tracking-tighter">SPIN CAST</span>
              </div>
            </button>

          </div>

          {/* Rite Track Stats Footer */}
          <div className="text-center font-mono text-[10px] space-y-0.5">
            <div className="text-amber-400 font-semibold">
              Cast Ring (1–6 Distance)
            </div>
            <div className="text-slate-400 text-[9px] flex items-center justify-center gap-2">
              <span>Karma: <strong className="text-cyan-300">{karmaPoints}</strong></span>
              <span>•</span>
              <span>Favor: <strong className="text-amber-300">{favorTokens}</strong></span>
            </div>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* CENTER ARENA: MASTER METALLIC TRAY WITH DUAL HEX BOARDS & 3D THRONE */}
      {/* ========================================================================= */}
      <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-4 sm:p-6 shadow-2xl overflow-hidden min-h-[520px] flex flex-col justify-between">
        
        {/* Background Grid Pattern Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        {/* Arena Header */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800/80 pb-3 gap-3">
          <div>
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-400" />
              THE OMNI BOARD — SOVEREIGN REALITY MATRIX
            </span>
            <span className="text-[11px] text-slate-400 block mt-0.5 font-mono">
              Dual 5x5 Hexagonal Tableau • Sized for Vitruvian Polyominoes & Non-Adjacency Laws
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowCouncilOverlay(!showCouncilOverlay);
                triggerSound('click');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                showCouncilOverlay
                  ? 'bg-indigo-900 border border-indigo-400 text-indigo-200 shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-800 border border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              {showCouncilOverlay ? 'Hide Council Overlay' : 'Show Council Overlay'}
            </button>
          </div>
        </div>

        {/* ARENA CONTENT: DUAL 5x5 HEXAGONAL BOARDS & PHOTOREALISTIC 3D GOLD THRONE */}
        <div className="relative z-10 my-6 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
          
          {/* BOARD ALPHA (LEFT 5x5 HEXAGONAL GRID) */}
          <div className="flex-1 w-full bg-slate-950/90 border border-slate-800/90 rounded-2xl p-4 shadow-xl">
            <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase mb-3 text-center flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Board Alpha (5x5 Hex Tableau)
            </div>
            
            {/* 5x5 Hexagon Grid */}
            <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
              {Array(25).fill(null).map((_, idx) => {
                const col = String.fromCharCode(97 + (idx % 5));
                const row = Math.floor(idx / 5) + 1;
                const isCenter = col === 'c' && row === 3;
                const tileKey = `alpha-${col}${row}`;
                const tileState = hexGridState[tileKey] || { owner: 'neutral' };

                let tileStyle = 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-cyan-400/80 hover:text-cyan-300';
                if (isCenter) {
                  tileStyle = 'bg-gradient-to-tr from-amber-600/40 to-yellow-400/30 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/30 ring-2 ring-amber-400/50';
                } else if (tileState.owner === 'teamA') {
                  tileStyle = 'bg-cyan-950/90 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/30';
                } else if (tileState.owner === 'teamB') {
                  tileStyle = 'bg-red-950/90 border-red-400 text-red-200 shadow-md shadow-red-500/30';
                }

                return (
                  <button
                    key={`alpha-hex-${idx}`}
                    onClick={() => handleHexClick('alpha', col, row)}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 font-mono text-[10px] transition-all duration-200 cursor-pointer ${tileStyle}`}
                    title={`Alpha ${col.toUpperCase()}${row} • Owner: ${tileState.owner}`}
                  >
                    <span className="font-bold">{col}{row}</span>
                    {isCenter ? (
                      <Crown className="w-3.5 h-3.5 text-amber-400 mt-0.5 animate-bounce" />
                    ) : tileState.owner === 'teamA' ? (
                      <span className="text-[9px] text-cyan-400 font-bold mt-0.5">✦ A</span>
                    ) : tileState.owner === 'teamB' ? (
                      <span className="text-[9px] text-red-400 font-bold mt-0.5">✦ B</span>
                    ) : (
                      <span className="text-[8px] text-slate-600 mt-0.5">•</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER 3D GOLD ASCENSION THRONE EMBLEM (Photorealistic Match) */}
          <div className="flex flex-col items-center justify-center p-4 bg-gradient-to-b from-amber-500/20 via-amber-500/10 to-transparent border border-amber-500/50 rounded-2xl shadow-2xl shadow-amber-500/20 max-w-[210px] w-full flex-shrink-0 group">
            
            {/* 3D Photorealistic Golden Throne Image */}
            <div 
              onClick={() => handleHexClick('center', 'c', 3)}
              className="w-28 h-32 rounded-2xl p-0.5 bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 shadow-2xl shadow-amber-500/50 border-2 border-amber-300 cursor-pointer hover:scale-105 transition-transform duration-300 relative overflow-hidden flex flex-col items-center justify-center"
              title="c3 Ascension Throne - Click to Claim Center Sovereignty!"
            >
              <img 
                src="/assets/throne_3d.jpg" 
                alt="c3 Ascension Throne" 
                className="w-full h-full object-cover rounded-[14px]"
              />
              <div className="absolute bottom-1 bg-slate-950/90 px-2 py-0.5 rounded border border-amber-400/80 text-[8px] font-extrabold font-mono text-amber-300 uppercase tracking-tight shadow">
                c3 THRONE
              </div>
            </div>

            {/* Throne Label */}
            <div className="text-xs font-mono text-amber-400 font-extrabold mt-2 text-center flex items-center gap-1">
              <Crown className="w-3.5 h-3.5" />
              c3 Ascension Throne
            </div>
            <div className="text-[9px] text-slate-400 text-center mt-0.5 font-mono">
              Status: <span className="text-amber-300 font-bold uppercase">{throneOwner}</span>
            </div>

          </div>

          {/* BOARD BETA (RIGHT 5x5 HEXAGONAL GRID) */}
          <div className="flex-1 w-full bg-slate-950/90 border border-slate-800/90 rounded-2xl p-4 shadow-xl">
            <div className="text-[10px] font-mono text-red-400 font-bold uppercase mb-3 text-center flex items-center justify-center gap-1.5">
              Board Beta (5x5 Hex Tableau)
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            </div>

            {/* 5x5 Hexagon Grid */}
            <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
              {Array(25).fill(null).map((_, idx) => {
                const col = String.fromCharCode(97 + (idx % 5));
                const row = Math.floor(idx / 5) + 1;
                const isCenter = col === 'c' && row === 3;
                const tileKey = `beta-${col}${row}`;
                const tileState = hexGridState[tileKey] || { owner: 'neutral' };

                let tileStyle = 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-red-400/80 hover:text-red-300';
                if (isCenter) {
                  tileStyle = 'bg-gradient-to-tr from-amber-600/40 to-yellow-400/30 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/30 ring-2 ring-amber-400/50';
                } else if (tileState.owner === 'teamA') {
                  tileStyle = 'bg-cyan-950/90 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/30';
                } else if (tileState.owner === 'teamB') {
                  tileStyle = 'bg-red-950/90 border-red-400 text-red-200 shadow-md shadow-red-500/30';
                }

                return (
                  <button
                    key={`beta-hex-${idx}`}
                    onClick={() => handleHexClick('beta', col, row)}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 font-mono text-[10px] transition-all duration-200 cursor-pointer ${tileStyle}`}
                    title={`Beta ${col.toUpperCase()}${row} • Owner: ${tileState.owner}`}
                  >
                    <span className="font-bold">{col}{row}</span>
                    {isCenter ? (
                      <Crown className="w-3.5 h-3.5 text-amber-400 mt-0.5 animate-bounce" />
                    ) : tileState.owner === 'teamA' ? (
                      <span className="text-[9px] text-cyan-400 font-bold mt-0.5">✦ A</span>
                    ) : tileState.owner === 'teamB' ? (
                      <span className="text-[9px] text-red-400 font-bold mt-0.5">✦ B</span>
                    ) : (
                      <span className="text-[8px] text-slate-600 mt-0.5">•</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* FLOATING COUNCIL VOTING OVERLAY WINDOW (Exact Match to Reference Screenshot) */}
        {showCouncilOverlay && (
          <div className="absolute right-4 sm:right-8 top-16 z-30 w-72 sm:w-80 bg-slate-950/95 border border-cyan-500/60 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl space-y-3 animate-fade-in">
            
            {/* Header with Close Button */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-cyan-400" />
                COUNCIL VOTING OVERLAY
              </span>
              <button 
                onClick={() => {
                  setShowCouncilOverlay(false);
                  triggerSound('click');
                }}
                className="w-5 h-5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-xs font-bold transition-colors"
                title="Close Council Overlay"
              >
                ✕
              </button>
            </div>

            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest">
              DYNAMIC VOTING POLLS
            </div>

            {/* Voting Options (A, B, C matching reference values 47%, 27%, 0%) */}
            <div className="space-y-3 font-mono text-xs">
              
              {/* Option A (Cyan) */}
              <div>
                <div className="flex items-center justify-between text-cyan-300 mb-1 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="text-cyan-400">🦅</span> A
                  </span>
                  <span className="text-sm font-extrabold">{votingPolls.optionA}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 shadow-md shadow-cyan-400/50 transition-all duration-300" 
                    style={{ width: `${votingPolls.optionA}%` }} 
                  />
                </div>
              </div>

              {/* Option B (Red) */}
              <div>
                <div className="flex items-center justify-between text-red-400 mb-1 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="text-red-400">🛡️</span> B
                  </span>
                  <span className="text-sm font-extrabold">{votingPolls.optionB}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-red-500 to-rose-400 shadow-md shadow-red-400/50 transition-all duration-300" 
                    style={{ width: `${votingPolls.optionB}%` }} 
                  />
                </div>
              </div>

              {/* Option C (Neutral) */}
              <div>
                <div className="flex items-center justify-between text-slate-400 mb-1 font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="text-slate-400">⭕</span> C
                  </span>
                  <span className="text-sm font-extrabold">{votingPolls.optionC}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-slate-600 transition-all duration-300" 
                    style={{ width: `${votingPolls.optionC}%` }} 
                  />
                </div>
              </div>

            </div>

            {/* Vote Action Buttons (Aye / Nay / Abstain) */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <button 
                onClick={() => handleVote('Aye')}
                className={`py-1.5 border rounded-xl text-xs font-mono font-bold transition-all shadow ${
                  votingPolls.playerVoted === 'Aye'
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 ring-2 ring-cyan-400'
                    : 'bg-cyan-950/60 border-cyan-500/50 hover:bg-cyan-600 text-cyan-200'
                }`}
              >
                Aye
              </button>
              <button 
                onClick={() => handleVote('Nay')}
                className={`py-1.5 border rounded-xl text-xs font-mono font-bold transition-all shadow ${
                  votingPolls.playerVoted === 'Nay'
                    ? 'bg-red-500 text-slate-950 border-red-300 ring-2 ring-red-400'
                    : 'bg-red-950/60 border-red-500/50 hover:bg-red-600 text-red-200'
                }`}
              >
                Nay
              </button>
              <button 
                onClick={() => handleVote('Abstain')}
                className={`py-1.5 border rounded-xl text-xs font-mono font-bold transition-all shadow ${
                  votingPolls.playerVoted === 'Abstain'
                    ? 'bg-slate-400 text-slate-950 border-slate-200 ring-2 ring-slate-400'
                    : 'bg-slate-900 border-slate-700 hover:bg-slate-800 text-slate-300'
                }`}
              >
                Abstain
              </button>
            </div>

            <div className="text-[9px] font-mono text-slate-500 text-center">
              Total Ballots Cast: {votingPolls.totalVotes} • Motion Resolves Next Cycle
            </div>

          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* BOTTOM TRAY: 7-FORCE CARD TRAY (GLOWING HOLOGRAPHIC SMART CARDS) */}
      {/* ========================================================================= */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
        
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            7-FORCE CARD TRAY (NFC KINETIC HOLOGRAPHIC SMART TRAY)
          </span>
          <span className="text-[10px] font-mono text-cyan-400 font-bold">
            ACTIVE FORCE: <strong className="text-amber-300">{selectedCard.name.toUpperCase()}</strong>
          </span>
        </div>

        {/* 7 Glowing Holographic Deck Cards (Exact Match to Reference Screenshot) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { 
              id: 'phanta', 
              name: 'PHANTA', 
              color: '#ec4899', 
              bg: 'from-pink-950/90', 
              border: 'border-pink-500', 
              text: 'text-pink-400',
              image: '/assets/card_phanta.jpg'
            },
            { 
              id: 'aether', 
              name: 'AETHER', 
              color: '#06b6d4', 
              bg: 'from-cyan-950/90', 
              border: 'border-cyan-500', 
              text: 'text-cyan-400',
              image: '/assets/card_aether.jpg'
            },
            { 
              id: 'dynamo', 
              name: 'DYNAMO', 
              color: '#f59e0b', 
              bg: 'from-amber-950/90', 
              border: 'border-amber-500', 
              text: 'text-amber-400',
              svg: (
                <svg className="w-10 h-10 text-amber-400" viewBox="0 0 48 48" fill="none">
                  <path d="M 28 6 L 12 26 L 24 26 L 20 42 L 36 22 L 24 22 Z" fill="#b45309" stroke="#fbbf24" strokeWidth="2"/>
                </svg>
              ) 
            },
            { 
              id: 'valor', 
              name: 'VALOR', 
              color: '#ef4444', 
              bg: 'from-red-950/90', 
              border: 'border-red-500', 
              text: 'text-red-400',
              svg: (
                <svg className="w-10 h-10 text-red-400" viewBox="0 0 48 48" fill="none">
                  <path d="M 24 6 L 40 14 L 34 36 L 24 44 L 14 36 L 8 14 Z" fill="#7f1d1d" stroke="#f87171" strokeWidth="2"/>
                  <path d="M 24 14 L 30 24 L 24 34 L 18 24 Z" fill="#ef4444"/>
                </svg>
              ) 
            },
            { 
              id: 'echo', 
              name: 'ECHO', 
              color: '#8b5cf6', 
              bg: 'from-purple-950/90', 
              border: 'border-purple-500', 
              text: 'text-purple-400',
              svg: (
                <svg className="w-10 h-10 text-purple-400" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="18" stroke="#8b5cf6" strokeWidth="2" fill="none"/>
                  <circle cx="24" cy="24" r="12" stroke="#c084fc" strokeWidth="2" fill="none"/>
                  <circle cx="24" cy="24" r="6" stroke="#e879f9" strokeWidth="2" fill="#581c87"/>
                </svg>
              ) 
            },
            { 
              id: 'gravity', 
              name: 'GRAVITY', 
              color: '#64748b', 
              bg: 'from-slate-900', 
              border: 'border-slate-500', 
              text: 'text-slate-300',
              svg: (
                <svg className="w-10 h-10 text-slate-300" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="12" fill="#334155" stroke="#94a3b8" strokeWidth="2"/>
                  <ellipse cx="24" cy="24" rx="20" ry="6" stroke="#cbd5e1" strokeWidth="2" transform="rotate(-20 24 24)" fill="none"/>
                </svg>
              ) 
            },
            { 
              id: 'quantum', 
              name: 'QUANTUM', 
              color: '#10b981', 
              bg: 'from-emerald-950/90', 
              border: 'border-emerald-500', 
              text: 'text-emerald-400',
              svg: (
                <svg className="w-10 h-10 text-emerald-400" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="8" fill="#065f46" stroke="#34d399" strokeWidth="2"/>
                  <circle cx="12" cy="14" r="3" fill="#6ee7b7"/>
                  <circle cx="36" cy="34" r="3" fill="#6ee7b7"/>
                  <path d="M 12 14 Q 24 24 36 34" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3"/>
                </svg>
              ) 
            }
          ].map(card => {
            const isSelected = selectedCardId === card.id;

            return (
              <button
                key={card.id}
                onClick={() => handlePlayCard(card)}
                className={`h-40 rounded-2xl border-2 p-3 bg-gradient-to-b ${card.bg} to-slate-950 flex flex-col justify-between transition-all duration-300 text-left shadow-xl relative overflow-hidden group ${
                  card.border
                } ${
                  isSelected 
                    ? 'ring-4 ring-amber-400/80 scale-105 shadow-2xl shadow-amber-500/30' 
                    : 'hover:scale-102 opacity-90 hover:opacity-100 hover:border-white/60'
                }`}
              >
                {/* Holographic Specular Shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none group-hover:translate-x-full transition-transform duration-700" />

                <div className="flex items-center justify-between z-10">
                  <div className="w-10 h-10 flex items-center justify-center overflow-hidden rounded-lg">
                    {card.image ? (
                      <img src={card.image} alt={card.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      card.svg
                    )}
                  </div>
                  <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80 border border-slate-800 ${card.text}`}>
                    NFC LINKED
                  </span>
                </div>

                <div className="space-y-1 z-10">
                  <div className={`text-xs font-black font-mono tracking-wider ${card.text}`}>
                    {card.name}
                  </div>
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full" style={{ backgroundColor: card.color, width: '85%' }} />
                  </div>
                  <div className="text-[8px] font-mono text-slate-400">
                    Click to bind hex force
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
