/**
 * 3-Player AI Automa Integration Service
 * Runs a fixed heuristic for the 4th role in 3-player match variants.
 * Rules: Always selects the cheapest available action, never initiates Accusations.
 */

class AutomaWorker {
    constructor(automaRole = 'DISRUPTOR') {
        this.automaRole = automaRole;
        this.karmaPoints = 0;
        this.favorTokens = 3;
    }

    /**
     * Computes the optimal low-cost action for the Automa on its turn.
     * @param {Object} currentGameState
     * @returns {Object} Selected action payload
     */
    evaluateNextAction(currentGameState) {
        const availableActions = currentGameState.availableActions || [];
        
        // Filter out any Accusation actions (Automa never accuses)
        const validActions = availableActions.filter(act => act.type !== 'ACCUSATION');

        if (validActions.length === 0) {
            return { type: 'PASS', reason: 'No non-accusation actions available' };
        }

        // Sort by resource cost ascending (always chooses cheapest available action)
        validActions.sort((a, b) => (a.cost || 0) - (b.cost || 0));

        const chosenAction = validActions[0];
        console.log(`[Automa ${this.automaRole}] Executing cheapest action: ${chosenAction.name || chosenAction.type} (Cost: ${chosenAction.cost || 0})`);

        return chosenAction;
    }

    /**
     * Resolves Council vote call by agreeing with majority or voting neutral.
     */
    evaluateCouncilVote(proposal) {
        return {
            voter: `AUTOMA_${this.automaRole}`,
            voteChoice: 'ABSTAIN_OR_CHEAPEST',
            weight: 1.0
        };
    }
}

module.exports = AutomaWorker;
