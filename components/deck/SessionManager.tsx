import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../services/store';
import Button from '../ui/Button';
import Input from '../ui/Input';

const SessionManager: React.FC = () => {
  const navigate = useNavigate();
  const { createdCards, createSession } = useStore();
  
  const [numPlayers, setNumPlayers] = useState(2);
  const [cardsPer, setCardsPer] = useState(3);
  const [generatedLinks, setGeneratedLinks] = useState<{id: string, url: string, path: string}[]>([]);

  const handleStartSession = () => {
    if (createdCards.length === 0) {
        alert("POOL EMPTY! MAKE CARDS FIRST.");
        return;
    }

    const sessionId = createSession(numPlayers, cardsPer);
    if (!sessionId) return;

    const baseUrl = window.location.href.split('#')[0];
    const links = [];
    for (let i = 1; i <= numPlayers; i++) {
        links.push({
            id: i.toString(),
            url: `${baseUrl}#/open/${sessionId}/${i}`,
            path: `/open/${sessionId}/${i}`
        });
    }
    setGeneratedLinks(links);
  };

  const isBlob = typeof window !== 'undefined' && window.location.protocol === 'blob:';

  return (
    <section className="bg-acid-cyan p-6 border-4 border-black shadow-hard relative">
      <div className="absolute top-0 right-0 p-2 bg-black text-white font-mono text-xs font-bold border-l-4 border-b-4 border-black">
        CONTROL_PANEL
      </div>
      
      <h2 className="text-2xl font-black uppercase mb-6 bg-white inline-block px-2 border-2 border-black transform rotate-1 mt-4">
        Start Game
      </h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
           <Input 
              label="PLAYERS"
              type="number" 
              min={1} 
              value={numPlayers} 
              onChange={(e) => setNumPlayers(parseInt(e.target.value))}
              className="bg-white"
           />
           <Input 
              label="CARDS/P"
              type="number" 
              min={1} 
              value={cardsPer} 
              onChange={(e) => setCardsPer(parseInt(e.target.value))}
           />
      </div>

      {generatedLinks.length === 0 ? (
           <Button
              onClick={handleStartSession}
              className="bg-black text-white hover:bg-slate-800 border-white"
           >
              PRINT PACKS
           </Button>
      ) : (
          <div className="space-y-4 bg-white p-4 border-2 border-black">
              <div className="flex justify-between items-center border-b-2 border-black pb-2">
                  <h3 className="font-black uppercase">LINKS READY</h3>
                  <button onClick={() => setGeneratedLinks([])} className="text-xs font-mono underline hover:bg-black hover:text-white px-1">RESET</button>
              </div>
              
              <div className="grid gap-2">
                  {generatedLinks.map((link) => (
                      <div key={link.id} className="bg-slate-100 p-2 border-2 border-black flex items-center justify-between gap-2">
                          <span className="font-bold text-sm">P{link.id}</span>
                          <div className="flex gap-2">
                              <button 
                                  onClick={() => navigate(link.path)}
                                  className="px-2 py-1 bg-acid-green border border-black text-xs font-bold hover:bg-white"
                              >
                                  OPEN
                              </button>
                              <button 
                                  onClick={() => navigator.clipboard.writeText(link.url)}
                                  className="px-2 py-1 bg-white border border-black text-xs font-bold hover:bg-slate-200"
                              >
                                  COPY
                              </button>
                          </div>
                      </div>
                  ))}
              </div>
              
              {isBlob && (
                <div className="bg-red-100 text-red-600 text-[10px] font-mono border border-red-500 p-1">
                    PREVIEW MODE: LINKS WONT COPY. USE OPEN.
                </div>
              )}
          </div>
      )}
    </section>
  );
};

export default SessionManager;