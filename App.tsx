import React from 'react';
import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import HomeScreen from './components/HomeScreen';
import CreateCardScreen from './components/CreateCardScreen';
import PlaySetupScreen from './components/PlaySetupScreen';
import PackReveal from './components/PackReveal';

const PackRevealWrapper = () => {
    const { sessionId, playerId } = useParams();
    
    if (!sessionId) {
        return <div className="p-10 text-center text-red-600 font-bold bg-white border-4 border-black inline-block m-10 shadow-hard">Error: Missing Session ID</div>;
    }
    
    // Default to '1' if accessed without specific player ID for quick testing
    const pid = playerId || '1'; 

    return <PackReveal sessionId={sessionId} playerId={pid} />;
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/create" element={<CreateCardScreen />} />
          <Route path="/play" element={<PlaySetupScreen />} />
          <Route path="/open/:sessionId/:playerId" element={<PackRevealWrapper />} />
          <Route path="/open/:sessionId" element={<PackRevealWrapper />} />
        </Routes>
      </HashRouter>
    </div>
  );
};

export default App;