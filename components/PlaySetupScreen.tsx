import React from 'react';
import { useNavigate } from 'react-router-dom';
import SessionManager from './deck/SessionManager';
import Button from './ui/Button';

const PlaySetupScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
       <header className="p-4 flex items-center border-b border-slate-100">
        <Button variant="ghost" onClick={() => navigate('/')} className="w-auto px-2 mr-4">
          ← Back
        </Button>
        <h1 className="text-xl font-bold uppercase">Game Setup</h1>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-2xl mx-auto w-full">
        <SessionManager />
      </main>
    </div>
  );
};

export default PlaySetupScreen;