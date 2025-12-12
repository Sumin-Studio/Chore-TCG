export enum Rarity {
  COMMON = 'COMMON',
  UNCOMMON = 'UNCOMMON',
  RARE = 'RARE',
  LEGENDARY = 'LEGENDARY',
}

export interface CardData {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  rarity: Rarity;
  weight: number;
}

export interface Session {
  id: string;
  totalPlayers: number;
  cardsPerPack: number;
  distributedPacks: Record<string, CardData[]>; // playerId -> Cards
  openedPacks: string[]; // List of playerIds who have opened their packs
}

export interface AppState {
  createdCards: CardData[];
  currentSession: Session | null;
  currentPlayerId: string | null;
  
  // Actions
  addCard: (card: CardData) => void;
  createSession: (totalPlayers: number, cardsPerPack: number) => string;
  setPlayerId: (id: string) => void;
  markPackOpened: (playerId: string) => void;
  resetSession: () => void;
}