-- =============================================================================
-- THE OMNI BOARD: SOVEREIGN CONVERGENCE - DATABASE SCHEMA MANIFEST (V1)
-- Verified against Solenar Expanse / Kethraval Anthology Specifications
-- =============================================================================

-- 1. Paninian Role Cards Catalog (120 Total Cards)
CREATE TABLE IF NOT EXISTS paninian_role_cards (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(128) NOT NULL,
    role VARCHAR(32) NOT NULL, -- 'STRATEGIST', 'BUILDER', 'HEALER', 'DISRUPTOR'
    card_type VARCHAR(32) NOT NULL, -- 'MODIFIER', 'ACTION', 'TARGET', 'CUT'
    cost INT NOT NULL DEFAULT 0,
    element VARCHAR(32) NOT NULL, -- 'CINDER', 'TIDE', 'ROOT', 'GALE', 'PHANTA', 'AETHER', 'DYNAMO', 'VALOR', 'ECHO', 'GRAVITY', 'QUANTUM'
    description TEXT NOT NULL,
    rule_effect TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Component Token Database (17 Markers)
CREATE TABLE IF NOT EXISTS tokens_manifest (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(64) NOT NULL,
    category VARCHAR(32) NOT NULL,
    max_supply INT NOT NULL,
    description TEXT NOT NULL
);

-- Seed 17 Verified Markers
INSERT INTO tokens_manifest (id, name, category, max_supply, description) VALUES
('tok-core-hub', 'Core Hub', 'STRUCTURE', 4, 'Central node anchor marker for grid operations'),
('tok-territory', 'Territory Marker', 'CONTROL', 12, 'Defines territorial control across Board Alpha/Beta'),
('tok-foundry', 'Foundry Node', 'RESOURCE', 6, 'Generates kinetic and arcane fuel'),
('tok-res-cinder', 'Cinder Element', 'RESOURCE', 20, 'Fire division energy counter'),
('tok-res-tide', 'Tide Element', 'RESOURCE', 20, 'Water division fluid energy counter'),
('tok-res-root', 'Root Element', 'RESOURCE', 20, 'Earth division stability counter'),
('tok-res-gale', 'Gale Element', 'RESOURCE', 20, 'Air division velocity counter'),
('tok-res-phanta', 'Phanta Essence', 'RESOURCE', 15, 'Illusion & spirit energy counter'),
('tok-res-aether', 'Aether Essence', 'RESOURCE', 15, 'Pure arcane conduit counter'),
('tok-res-dynamo', 'Dynamo Power', 'RESOURCE', 15, 'Kinetic engine force counter'),
('tok-wallet-credit', 'Wallet Credit', 'ECONOMY', 9999, 'Standard Solenar Expanse currency ledger unit'),
('tok-karmic-debt', 'Karmic Debt Marker', 'LEDGER', 50, 'Tracks unpaid debt tokens in the Sovereign ledger'),
('tok-tension', 'Tension Indicator', 'LAYER', 10, 'Monitors escalation state across Council voting cycles'),
('tok-danger-zone', 'Danger Zone Boundary', 'GRID', 8, 'Highlights volatile board cells'),
('tok-void', 'Void Anomaly Marker', 'GRID', 4, 'Locks grid cells against polyomino placement'),
('tok-chitragupta', 'Chitragupta Engine Node', 'RECKONING', 1, 'Core arbiter token for match resolution'),
('tok-ember-bank', 'Ember Token', 'LOOM', 60, 'Loom side resource pool marker')
ON CONFLICT (id) DO NOTHING;

-- 3. Celestial Event Deck (24 Verified Events)
CREATE TABLE IF NOT EXISTS celestial_events_deck (
    card_number INT PRIMARY KEY,
    name VARCHAR(64) NOT NULL,
    effect_summary TEXT NOT NULL,
    grid_modifier TEXT NOT NULL,
    hand_modifier TEXT NOT NULL,
    council_modifier TEXT NOT NULL,
    is_permanent BOOLEAN DEFAULT FALSE
);

INSERT INTO celestial_events_deck (card_number, name, effect_summary, grid_modifier, hand_modifier, council_modifier, is_permanent) VALUES
(1, 'Solar Ascendant', 'Solar energy surges across all layers.', 'Enclosure value +1', 'Fire-Division Duels +2', 'Solar-aligned votes count double', FALSE),
(2, 'Lunar Eclipse', 'Shadows wrap the grid and hand.', 'Non-Adjacency suspended', 'Water-Division Duels ignore Tempo', 'All Alliances secretly re-declared', FALSE),
(3, 'The Reckoning Wind', 'Gale winds destabilize structure.', 'Tiles may only move, not place', 'Duels resolve at doubled stakes', 'No new Accusations allowed', FALSE),
(4, 'Retrograde', 'Stasis grips the board.', 'Convergence Point locked', 'Tempo capped at 1', 'Healers tie-break suspended', FALSE),
(5, 'Cosmic Convergence', 'Harmonic cosmic alignment.', 'Enclosures need half usual tiles', 'Won Duel advances Rite Track', 'Any vote may be called anytime', FALSE),
(6, 'The Fracture', 'Permanent reality rupture.', 'Choose one table effect to persist rest of game', 'Choose one table effect', 'Choose one table effect', TRUE),
(7, 'Venus Conjunction', 'Grace lowers cost barriers.', 'Healer-adjacent tiles cost -1', 'Water Duels +1', 'Alliances cost 0 Favor', FALSE),
(8, 'Mars Ascendant', 'War fervor flares up.', 'Enclosures need 1 fewer tile', 'Tempo cap +1', 'Accusations cost double Favor', FALSE),
(9, 'Mercury Retrograde', 'Spatial shift and misdirection.', 'Relocate tile instead of place', 'Wager reveal order reverses', 'No Calls allowed', FALSE),
(10, 'Jupiter’s Boon', 'Bountiful cosmos blessing.', 'Each player gains 1 free resource', 'Each player gains 1 free resource', 'Each player gains 1 free resource', FALSE),
(11, 'Saturn’s Judgment', 'Strict karmic oversight.', 'Non-Adjacency doubles in strictness', 'Lost Duel costs extra card', 'Tie-break suspended', FALSE),
(12, 'Uranus Surge', 'Volatile energy outbreak.', 'Convergence claimable twice', 'Wager cap raised to 4', 'Second vote may be called', FALSE),
(13, 'Neptune’s Veil', 'Deep fog hides intention.', 'Enclosure checks hidden', 'Lost-Duel hands stay hidden', 'Allegiances hidden this Cycle', FALSE),
(14, 'Pluto’s Reckoning', 'Irreversible necrotic decree.', 'Enclosures permanent', 'Duel losses cost double Ember', 'Successful Accusation is irreversible', FALSE),
(15, 'The Waning Crescent', 'Ebbing tide across reality.', 'Placements -1', 'Hand limit -1', 'Vote weight -1', FALSE),
(16, 'The Waxing Gibbous', 'Surging tide across reality.', 'Placements +1', 'Hand limit +1', 'Vote weight +1', FALSE),
(17, 'Solar Flare', 'Solar heat decides duels.', 'Standard rules', 'Duels automatically favor higher Karma holder', 'Standard rules', FALSE),
(18, 'Lunar Nadir', 'Grid stasis peak.', 'No new tiles, only upgrades to existing ones', 'Standard rules', 'Standard rules', FALSE),
(19, 'The Long Night', 'Silence falls on council.', 'Standard rules', 'Standard rules', 'Votes require unanimity, not majority', FALSE),
(20, 'Dawn’s Reckoning', 'The Rite accelerates.', 'Standard rules', 'Standard rules', 'Rite advances double for every Confluence Event', FALSE),
(21, 'The Still Hour', 'Deliberate calm beat.', 'No effect', 'No effect', 'No effect', FALSE),
(22, 'The Gathering Storm', 'Escalation costs increase.', 'Costs +1 across all layers', 'Costs +1 across all layers', 'Costs +1 across all layers', FALSE),
(23, 'The Clearing Sky', 'Calm releases costs.', 'Costs -1 across all layers', 'Costs -1 across all layers', 'Costs -1 across all layers', FALSE),
(24, 'The Final Ember', 'The final flame sparks the end.', 'Triggers immediate Reckoning Phase', 'Triggers immediate Reckoning Phase', 'Triggers immediate Reckoning Phase', TRUE)
ON CONFLICT (card_number) DO NOTHING;

-- 4. Match State Ledger Table
CREATE TABLE IF NOT EXISTS match_state_ledger (
    match_id VARCHAR(64) PRIMARY KEY,
    current_phase VARCHAR(32) NOT NULL, -- 'SETUP', 'CYCLE', 'RECKONING'
    current_cycle INT NOT NULL DEFAULT 1,
    concord_track_team_a INT NOT NULL DEFAULT 0,
    concord_track_team_b INT NOT NULL DEFAULT 0,
    rite_track_waypoint INT NOT NULL DEFAULT 0,
    active_celestial_card INT REFERENCES celestial_events_deck(card_number),
    board_alpha_state JSONB NOT NULL DEFAULT '{}'::jsonb,
    board_beta_state JSONB NOT NULL DEFAULT '{}'::jsonb,
    loom_weave_slots JSONB NOT NULL DEFAULT '[]'::jsonb,
    aerie_grid_state JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Player Ledger & Allegiances Table
CREATE TABLE IF NOT EXISTS player_match_ledger (
    id SERIAL PRIMARY KEY,
    match_id VARCHAR(64) REFERENCES match_state_ledger(match_id),
    player_id VARCHAR(64) NOT NULL,
    player_name VARCHAR(64) NOT NULL,
    role VARCHAR(32) NOT NULL, -- 'STRATEGIST', 'BUILDER', 'HEALER', 'DISRUPTOR'
    secret_allegiance VARCHAR(32) NOT NULL, -- 'SOLAR', 'LUNAR', 'NEUTRAL'
    vote_weight_multiplier FLOAT NOT NULL DEFAULT 1.0,
    karma_points INT NOT NULL DEFAULT 0,
    favor_tokens INT NOT NULL DEFAULT 3,
    hand_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_accusation_locked BOOLEAN DEFAULT FALSE
);
