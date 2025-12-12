import React from 'react';
import CreateCardForm from './deck/CreateCardForm';
import CardPool from './deck/CardPool';
import SessionManager from './deck/SessionManager';

const DeckBuilder: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-12 pb-32">
      {/* HEADER */}
      <header className="relative py-12 mb-12 text-center border-b-4 border-black">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-acid-pink border-4 border-black rounded-full mix-blend-multiply opacity-80 animate-pulse"></div>
        <div className="absolute top-4 right-10 w-16 h-16 bg-acid-green border-4 border-black transform rotate-12"></div>
        
        <h1 className="relative z-10 text-6xl md:text-8xl font-black text-black italic tracking-tighter transform -skew-x-12 drop-shadow-hard-lg bg-white inline-block px-6 border-4 border-black">
          CHORE<br/><span className="text-acid-pink">PACKET</span>
        </h1>
        <div className="mt-6 flex justify-center gap-4">
             <span className="bg-black text-white px-3 py-1 font-mono font-bold uppercase transform -rotate-2">Vol. 1</span>
             <span className="bg-acid-green text-black border-2 border-black px-3 py-1 font-mono font-bold uppercase transform rotate-2">2025 Edition</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: CREATION */}
          <div className="lg:col-span-5 space-y-8">
              <CreateCardForm />
              <SessionManager />
          </div>

          {/* RIGHT COLUMN: POOL */}
          <div className="lg:col-span-7">
              <CardPool />
          </div>
      </div>
    </div>
  );
};

export default DeckBuilder;