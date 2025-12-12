import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../services/store';
import CardPool from './deck/CardPool';
import Button from './ui/Button';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { createdCards } = useStore();

  return (
    <div className="min-h-screen relative flex flex-col font-sans">
      {/* HEADER: Full Width with Rounded Bottom */}
      {/* Height: 64px, Radius: 24px (rounded-b-[24px]), Subtle Inner Shadow + Realistic Drop Shadow */}
      <header className="fixed top-0 left-0 right-0 z-20">
        <div className="bg-white w-full h-[64px] flex flex-col justify-center items-center rounded-b-[24px] border-b border-slate-200 text-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.15)]">
          <h1 className="text-[18px] font-bold text-[#424242] uppercase tracking-wide leading-none mb-1">Your Deck</h1>
          <p className="text-slate-500 text-sm leading-none">[{createdCards.length} cards]</p>
        </div>
      </header>

      {/* BODY: Scrollable Grid Content */}
      <main className="flex-1 pt-24 pb-32 px-4 overflow-y-auto">
        <div className="max-w-4xl mx-auto h-full">
            <CardPool />
        </div>
      </main>

      {/* FOOTER: Floating Buttons */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-stone-100 via-stone-100/80 to-transparent">
        <div className="max-w-md mx-auto flex gap-4">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/create')}
          >
            + Create cards
          </Button>
          <Button 
            variant="primary" 
            onClick={() => navigate('/play')}
          >
            Play →
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default HomeScreen;