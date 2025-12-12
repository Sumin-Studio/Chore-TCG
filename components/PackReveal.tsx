import React, { useEffect } from 'react';
import { useStore } from '../services/store';
import BoosterPack3D from './BoosterPack3D';
import { Card } from './Card';
import { CardData } from '../types';
import Button from './ui/Button';

interface PackRevealProps {
  sessionId: string;
  playerId: string;
}

const PackReveal: React.FC<PackRevealProps> = ({ sessionId, playerId }) => {
  const { currentSession, markPackOpened, setPlayerId } = useStore();

  useEffect(() => {
    setPlayerId(playerId);
  }, [playerId, setPlayerId]);

  if (!currentSession || currentSession.id !== sessionId) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
           <h2 className="text-2xl font-bold mb-2">Session Not Found</h2>
           <p className="text-slate-400">This link might be invalid or expired.</p>
           <a href="#/" className="mt-4 inline-block text-cyan-400 hover:underline">Go Home</a>
        </div>
      </div>
    );
  }

  const myCards: CardData[] = currentSession.distributedPacks[playerId] || [];
  const isOpened = currentSession.openedPacks.includes(playerId);

  if (myCards.length === 0) {
      return (
        <div className="min-h-screen flex items-center justify-center text-white p-4">
             <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl max-w-sm text-center">
                 <h3 className="text-xl font-bold text-red-400 mb-2">Access Denied</h3>
                 <p className="text-slate-400">Player {playerId} was not part of this distribution.</p>
             </div>
        </div>
      );
  }

  const handleRip = () => {
      markPackOpened(playerId);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-950">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black z-0" />
      
      {/* 3D Pack Layer */}
      {!isOpened && (
        <div className="absolute inset-0 z-10 transition-opacity duration-1000">
          <BoosterPack3D onRip={handleRip} />
           <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none">
            <p className="text-white/80 animate-pulse text-lg font-bold tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                Tap to Rip
            </p>
          </div>
        </div>
      )}

      {/* Cards Reveal Layer */}
      {isOpened && (
        <div className="relative z-20 w-full h-full overflow-y-auto p-6 pb-20 scrollbar-thin scrollbar-thumb-cyan-900 scrollbar-track-transparent">
            <header className="text-center mb-8 animate-fade-in-down">
                <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter drop-shadow-lg">
                    Pack Opened!
                </h1>
                <p className="text-cyan-400 font-mono text-sm">Target: Player {playerId}</p>
            </header>

            <div className="flex flex-col gap-12 items-center">
                {myCards.map((card, index) => (
                    <Card key={`${card.id}-${index}`} data={card} index={index} />
                ))}
            </div>

            <div className="mt-12 text-center pb-12 max-w-xs mx-auto">
                <p className="text-slate-500 text-sm mb-4">Screenshot your chores!</p>
                <a href="#/" className="block">
                    <Button variant="secondary">Back to Main Menu</Button>
                </a>
            </div>
        </div>
      )}
    </div>
  );
};

export default PackReveal;