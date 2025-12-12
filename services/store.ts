import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState, CardData, Session } from '../types';
import { idbStorage } from './storage';

// Helper to generate UUID-like string
const uuid = () => Math.random().toString(36).substring(2, 9);

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      createdCards: [],
      currentSession: null,
      currentPlayerId: null,

      addCard: (card: CardData) => {
        set((state) => ({ createdCards: [...state.createdCards, card] }));
      },

      createSession: (totalPlayers: number, cardsPerPack: number) => {
        const { createdCards } = get();
        const sessionId = uuid();
        const distributedPacks: Record<string, CardData[]> = {};

        // Simple distribution algorithm based on weights
        const weightedPool: CardData[] = [];
        createdCards.forEach(card => {
           // Add card to pool N times based on weight
           const count = Math.ceil(card.weight / 5); 
           for(let i=0; i<count; i++) weightedPool.push(card);
        });

        if (weightedPool.length === 0) {
             return '';
        }

        // Generate packs for each player
        for (let i = 1; i <= totalPlayers; i++) {
          const pack: CardData[] = [];
          for (let c = 0; c < cardsPerPack; c++) {
            const randomIndex = Math.floor(Math.random() * weightedPool.length);
            pack.push(weightedPool[randomIndex]);
          }
          distributedPacks[i.toString()] = pack;
        }

        const newSession: Session = {
          id: sessionId,
          totalPlayers,
          cardsPerPack,
          distributedPacks,
          openedPacks: [],
        };

        set({ currentSession: newSession });
        return sessionId;
      },

      setPlayerId: (id: string) => set({ currentPlayerId: id }),

      markPackOpened: (playerId: string) => {
        set((state) => {
            if (!state.currentSession) return {};
            // Avoid duplicates
            if (state.currentSession.openedPacks.includes(playerId)) return {};
            
            return {
                currentSession: {
                    ...state.currentSession,
                    openedPacks: [...state.currentSession.openedPacks, playerId]
                }
            };
        });
      },

      resetSession: () => set({ currentSession: null }),
    }),
    {
      name: 'chore-packet-storage',
      // Switch to IndexedDB storage to allow for larger image data
      storage: createJSONStorage(() => idbStorage),
    }
  )
);
