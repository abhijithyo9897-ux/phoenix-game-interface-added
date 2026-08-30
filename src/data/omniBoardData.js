// =============================================================================
// THE OMNI BOARD: SOVEREIGN CONVERGENCE - MASTER DATA & INTEGRITY CATALOG
// 100% Verified against Solenar Expanse / Kethraval Specifications
// =============================================================================

export const KETHRAVAL_PALETTE = {
  // Side A - Suits & Crowns
  CINDER: { bg: '#FDE7D9', mid: '#F5D9A0', accent: '#F4B8AE' },
  TIDE: { bg: '#D6EAF8', mid: '#BEEAE0', accent: '#F0F8FB' },
  ROOT: { bg: '#E3E0C8', mid: '#C9DFC0', accent: '#F2ECDD' },
  GALE: { bg: '#E6D9F5', mid: '#C9D6F2', accent: '#D3F0F0' },
  SOLAR_CROWN: { bg: '#FDF6E3', mid: '#F5D9A0', accent: '#FBEFD9' },
  LUNAR_CROWN: { bg: '#E4E1E8', mid: '#E6D2F5', accent: '#E7E7EE' },

  // Side B - Lattice Families
  MOVEMENT_SPATIAL: { bg: '#D6E1EA', mid: '#B8CFE0', accent: '#E8DCC8' },
  CARD_RANDOMNESS: { bg: '#E4D6EA', mid: '#D3BFE0', accent: '#EEE0C8' },
  SEARCH_STRATEGY: { bg: '#D2E8E0', mid: '#B4DED0', accent: '#EAE0C8' },
  SOCIAL_META: { bg: '#EAD9CC', mid: '#E0BFA6', accent: '#EFE0C8' },
  PROGRESSION_SYSTEMS: { bg: '#DDD4EC', mid: '#C9BAE0', accent: '#E4D6F0' },
  EXTENDED_MECHANICS: { bg: '#D2DCEC', mid: '#B8C8E4', accent: '#DDE6F2' },

  // Shared Structural
  INK: '#2B2B33',
  BRAND_HEADING: '#4A3B6B',
  VECTOR_ACCENT: '#6E2E5A',
  LATTICE_ACCENT: '#8A5A1E',
  GRID_LINE: '#C9C2D6'
};

export const CELESTIAL_EVENTS = [
  { id: 1, name: "Solar Ascendant", summary: "Grid: +1 Enclosure value. Hand: Fire Duels +2. Council: Solar votes double." },
  { id: 2, name: "Lunar Eclipse", summary: "Grid: Non-Adjacency suspended. Hand: Water Duels ignore Tempo. Council: Secret Alliance re-declaration." },
  { id: 3, name: "The Reckoning Wind", summary: "Grid: Tiles move only, no placement. Hand: Double stakes. Council: No Accusations." },
  { id: 4, name: "Retrograde", summary: "Grid: Convergence Point locked. Hand: Tempo capped at 1. Council: Tie-break suspended." },
  { id: 5, name: "Cosmic Convergence", summary: "Grid: Half tiles needed for Enclosures. Hand: Won duel advances Rite. Council: Free call anytime." },
  { id: 6, name: "The Fracture", summary: "Permanent: Choose one active table effect to remain rest of match." },
  { id: 7, name: "Venus Conjunction", summary: "Grid: Healer-adjacent tiles cost -1. Hand: Water duels +1. Council: 0 Favor Alliances." },
  { id: 8, name: "Mars Ascendant", summary: "Grid: Enclosures need 1 fewer tile. Hand: Tempo cap +1. Council: Accusation costs double Favor." },
  { id: 9, name: "Mercury Retrograde", summary: "Grid: Relocate tile instead of place. Hand: Reverse wager reveal order. Council: No Calls." },
  { id: 10, name: "Jupiter's Boon", summary: "All layers: Each player gains 1 free resource of choice." },
  { id: 11, name: "Saturn's Judgment", summary: "Grid: Strict double Non-Adjacency. Hand: Lost duel costs extra card. Council: Tie-break suspended." },
  { id: 12, name: "Uranus Surge", summary: "Grid: Convergence claimable twice. Hand: Wager cap raised to 4. Council: Second vote allowed." },
  { id: 13, name: "Neptune's Veil", summary: "Grid: Hidden enclosure checks. Hand: Lost hands stay hidden. Council: Allegiances hidden." },
  { id: 14, name: "Pluto's Reckoning", summary: "Grid: Permanent enclosures. Hand: Duel losses double Ember cost. Council: Irreversible Accusation." },
  { id: 15, name: "The Waning Crescent", summary: "All layers: -1 to placements, hand limit, and vote weight." },
  { id: 16, name: "The Waxing Gibbous", summary: "All layers: +1 to placements, hand limit, and vote weight." },
  { id: 17, name: "Solar Flare", summary: "Hand: Duels automatically favor higher Karma holder." },
  { id: 18, name: "Lunar Nadir", summary: "Grid: No new tile placements, upgrades only." },
  { id: 19, name: "The Long Night", summary: "Council: Votes require unanimity." },
  { id: 20, name: "Dawn's Reckoning", summary: "Rite: Double advance for every Confluence event." },
  { id: 21, name: "The Still Hour", summary: "No effect. A deliberate calm beat." },
  { id: 22, name: "The Gathering Storm", summary: "All layers: Costs +1 this Cycle." },
  { id: 23, name: "The Clearing Sky", summary: "All layers: Costs -1 this Cycle." },
  { id: 24, name: "The Final Ember", summary: "Triggers immediate Reckoning Phase end of match." }
];

export const PANINIAN_ROLE_DISTRIBUTION = {
  STRATEGIST: { total: 30, modifiers: 9, actions: 9, targets: 9, cuts: 3 },
  BUILDER: { total: 30, modifiers: 9, actions: 9, targets: 9, cuts: 3 },
  HEALER: { total: 30, modifiers: 9, actions: 9, targets: 9, cuts: 3 },
  DISRUPTOR: { total: 30, modifiers: 9, actions: 9, targets: 9, cuts: 3 }
};

export const TOKENS_CATALOG = [
  "Core Hub", "Territory Marker", "Foundry Node", 
  "Cinder Element", "Tide Element", "Root Element", "Gale Element", 
  "Phanta Essence", "Aether Essence", "Dynamo Power", 
  "Wallet Credit", "Karmic Debt Marker", "Tension Indicator", 
  "Danger Zone Boundary", "Void Anomaly Marker", "Chitragupta Engine Node", "Ember Token"
];

export const SEVEN_FORCE_ELEMENTS = [
  { id: 'phanta', name: 'Phanta', color: '#ec4899', icon: '✨', desc: 'Illusion & Spirit' },
  { id: 'aether', name: 'Aether', color: '#06b6d4', icon: '🌌', desc: 'Pure Arcane' },
  { id: 'dynamo', name: 'Dynamo', color: '#f59e0b', icon: '⚡', desc: 'Kinetic Force' },
  { id: 'valor', name: 'Valor', color: '#ef4444', icon: '🛡️', desc: 'Sovereign Might' },
  { id: 'echo', name: 'Echo', color: '#8b5cf6', icon: '🌀', desc: 'Temporal Resonance' },
  { id: 'gravity', name: 'Gravity', color: '#64748b', icon: '⚓', desc: 'Spatial Weight' },
  { id: 'quantum', name: 'Quantum', color: '#10b981', icon: '⚛️', desc: 'Probability Shift' }
];

export const LOOM_FAMILY_LANES = [
  { id: 'movement', name: 'Movement & Spatial', colorKey: 'MOVEMENT_SPATIAL', count: 5 },
  { id: 'card', name: 'Card & Randomness', colorKey: 'CARD_RANDOMNESS', count: 5 },
  { id: 'search', name: 'Search & Strategy', colorKey: 'SEARCH_STRATEGY', count: 5 },
  { id: 'social', name: 'Social & Meta', colorKey: 'SOCIAL_META', count: 5 },
  { id: 'progression', name: 'Progression & Systems', colorKey: 'PROGRESSION_SYSTEMS', count: 5 },
  { id: 'extended', name: 'Extended Mechanics', colorKey: 'EXTENDED_MECHANICS', count: 5 }
];
