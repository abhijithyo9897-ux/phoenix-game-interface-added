package com.omniboard.game.domain.council;

import java.util.*;

/**
 * Core Domain Service: Council Layer Execution
 * Handles private Allegiances (Solar/Lunar/Neutral), Alliances (1 Favor to break), and Accusations.
 */
public class CouncilService {

    public enum Allegiance { SOLAR, LUNAR, NEUTRAL }

    public static class PlayerCouncilState {
        public String playerId;
        public Allegiance secretAllegiance;
        public String alliedPlayerId = null;
        public double voteWeightMultiplier = 1.0;
        public int favorTokens = 3;
        public boolean isAccusationLocked = false;
    }

    /**
     * Declares an alliance between two players.
     */
    public boolean declareAlliance(PlayerCouncilState p1, PlayerCouncilState p2) {
        p1.alliedPlayerId = p2.playerId;
        p2.alliedPlayerId = p1.playerId;
        return true;
    }

    /**
     * Breaks an existing alliance at the cost of 1 Favor token.
     */
    public boolean breakAlliance(PlayerCouncilState player, PlayerCouncilState ally) {
        if (player.favorTokens < 1) return false; // Must have 1 Favor token to break
        player.favorTokens -= 1;
        player.alliedPlayerId = null;
        ally.alliedPlayerId = null;
        return true;
    }

    /**
     * Evaluates a public Accusation.
     * Correct guess: Target vote weight halved (0.5x).
     * Incorrect guess: Accuser locked out of next council action.
     */
    public boolean processAccusation(PlayerCouncilState accuser, PlayerCouncilState target, Allegiance guessedAllegiance) {
        if (target.secretAllegiance == guessedAllegiance) {
            target.voteWeightMultiplier *= 0.5; // Halved vote weight for rest of game
            accuser.favorTokens += 1; // Reward accuser with 1 Favor
            return true;
        } else {
            accuser.isAccusationLocked = true; // Accuser skips next council action
            return false;
        }
    }
}
