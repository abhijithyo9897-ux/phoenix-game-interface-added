package com.omniboard.game.domain.grid;

import java.util.*;

/**
 * Hexagonal Architecture Core Domain Evaluator: Grid & Polyomino Placement
 * Enforces Non-Adjacency rules, c3 Ascension Throne gold cell rules, and Enclosures.
 */
public class GridPlacementEvaluator {

    public static final int GRID_SIZE = 5; // 5x5 Grid (Board Alpha / Board Beta)
    public static final String ASCENSION_THRONE_COORD = "c3"; // exact gold center

    public static class TilePlacement {
        public String polyominoId;
        public List<String> occupiedCoordinates; // e.g. ["a1", "a2", "b1"]
        public String playerId;
        public String boardId; // "ALPHA" or "BETA"
    }

    /**
     * Validates whether a tile placement obeys Non-Adjacency rules unless suspended by Celestial Deck (e.g. Card #2 Lunar Eclipse).
     */
    public boolean isValidPlacement(TilePlacement placement, Set<String> existingOccupied, boolean isNonAdjacencySuspended) {
        for (String coord : placement.occupiedCoordinates) {
            if (existingOccupied.contains(coord)) {
                return false; // Cell already occupied
            }
            if (!isNonAdjacencySuspended) {
                for (String neighbor : getOrthogonalNeighbors(coord)) {
                    if (existingOccupied.contains(neighbor)) {
                        return false; // Non-Adjacency rule violation
                    }
                }
            }
        }
        return true;
    }

    /**
     * Checks if a player has claimed the c3 Ascension Throne.
     */
    public boolean claimsAscensionThrone(TilePlacement placement) {
        return placement.occupiedCoordinates.contains(ASCENSION_THRONE_COORD);
    }

    private List<String> getOrthogonalNeighbors(String coord) {
        if (coord == null || coord.length() < 2) return Collections.emptyList();
        char col = coord.charAt(0);
        int row = Character.getNumericValue(coord.charAt(1));

        List<String> neighbors = new ArrayList<>();
        if (col > 'a') neighbors.add("" + (char)(col - 1) + row);
        if (col < 'e') neighbors.add("" + (char)(col + 1) + row);
        if (row > 1) neighbors.add("" + col + (row - 1));
        if (row < 5) neighbors.add("" + col + (row + 1));
        return neighbors;
    }
}
