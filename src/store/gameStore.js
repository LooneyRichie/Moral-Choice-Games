import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sanitizeChoiceId, validateAndSanitizeText, validateNumericInput } from '../utils/inputSanitization';

// Moral foundations and value axes
export const VALUE_TYPES = {
  TRUTH: 'truth',
  HARM_REDUCTION: 'harmReduction',
  FAIRNESS: 'fairness',
  LOYALTY: 'loyalty',
  AUTHORITY: 'authority',
  PURITY: 'purity',
  FREEDOM: 'freedom',
  OPTIMIZATION: 'optimization',
  COMPASSION: 'compassion',
  JUSTICE: 'justice'
};

// Store for game state and analytics
export const useGameStore = create(
  persist(
    (set, get) => ({
      // Current game state
      currentGame: null,
      currentNode: null,
      gameHistory: [],
      playerValues: {},
      
      // Analytics and tracking
      decisions: [],
      valueProfile: Object.keys(VALUE_TYPES).reduce((acc, key) => {
        acc[VALUE_TYPES[key]] = 0;
        return acc;
      }, {}),
      
      // Game configuration
      timerEnabled: true,
      uncertaintyVisible: true,
      
      // Actions
      startGame: (gameId) => set((state) => ({
        currentGame: gameId,
        currentNode: `${gameId}_start`,
        gameHistory: [...state.gameHistory, { gameId, startTime: Date.now() }]
      })),
      
      makeChoice: (choice, nodeId, rationale = '', confidence = 5) => {
        // Sanitize and validate inputs
        const sanitizedNodeId = sanitizeChoiceId(nodeId);
        const { sanitized: sanitizedRationale } = validateAndSanitizeText(rationale, { maxLength: 500 });
        const { value: validatedConfidence } = validateNumericInput(confidence, 1, 5);
        
        // Validate choice object structure
        if (!choice || typeof choice !== 'object') {
          console.warn('Invalid choice object provided to makeChoice');
          return null;
        }
        
        // Sanitize choice ID if present
        const sanitizedChoice = {
          ...choice,
          id: choice.id ? sanitizeChoiceId(choice.id) : undefined,
          nextNode: choice.nextNode ? sanitizeChoiceId(choice.nextNode) : undefined
        };

        const decision = {
          id: Date.now(),
          gameId: get().currentGame,
          nodeId: sanitizedNodeId,
          choice: sanitizedChoice,
          rationale: sanitizedRationale,
          confidence: validatedConfidence,
          timestamp: Date.now(),
          valueTags: Array.isArray(choice.valueTags) ? choice.valueTags : []
        };
        
        // Update value profile based on choice tags
        const newValueProfile = { ...get().valueProfile };
        decision.valueTags.forEach(tag => {
          // Only accept valid value types
          if (Object.values(VALUE_TYPES).includes(tag)) {
            newValueProfile[tag] = (newValueProfile[tag] || 0) + 1;
          }
        });
        
        set((state) => ({
          decisions: [...state.decisions, decision],
          valueProfile: newValueProfile,
          currentNode: sanitizedChoice.nextNode
        }));
        
        return decision;
      },
      
      updatePlayerValues: (values) => set((state) => ({
        playerValues: { ...state.playerValues, ...values }
      })),
      
      toggleTimer: () => set((state) => ({
        timerEnabled: !state.timerEnabled
      })),
      
      toggleUncertainty: () => set((state) => ({
        uncertaintyVisible: !state.uncertaintyVisible
      })),
      
      resetGame: () => set({
        currentGame: null,
        currentNode: null,
        decisions: [],
        valueProfile: Object.keys(VALUE_TYPES).reduce((acc, key) => {
          acc[VALUE_TYPES[key]] = 0;
          return acc;
        }, {})
      }),
      
      // Analytics getters
      getValueVector: () => {
        const profile = get().valueProfile;
        const total = Object.values(profile).reduce((sum, val) => sum + val, 0);
        if (total === 0) return profile;
        
        return Object.keys(profile).reduce((acc, key) => {
          acc[key] = profile[key] / total;
          return acc;
        }, {});
      },
      
      getDecisionStats: () => {
        const decisions = get().decisions;
        const avgConfidence = decisions.reduce((sum, d) => sum + d.confidence, 0) / decisions.length || 0;
        const valueFrequency = {};
        
        decisions.forEach(d => {
          d.valueTags?.forEach(tag => {
            valueFrequency[tag] = (valueFrequency[tag] || 0) + 1;
          });
        });
        
        return {
          totalDecisions: decisions.length,
          avgConfidence,
          valueFrequency
        };
      }
    }),
    {
      name: 'moral-choice-games-storage',
      partialize: (state) => ({
        gameHistory: state.gameHistory,
        decisions: state.decisions,
        valueProfile: state.valueProfile,
        playerValues: state.playerValues
      })
    }
  )
);