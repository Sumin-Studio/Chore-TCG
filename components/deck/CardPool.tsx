
import React from 'react';
import { useStore } from '../../services/store';
import { RARITY_STYLES } from '../../constants';

const CardPool: React.FC = () => {
  const { createdCards } = useStore();

  if (createdCards.length === 0) {
      return (
          <div className="h-[60vh] flex flex-col items-center justify-center opacity-30">
              {/* Invisible grid placeholder helps create the empty space feel */}
              <p className="text-slate-400 font-mono text-sm">No cards created yet.</p>
          </div>
      );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pb-20">
        {createdCards.map((card) => (
            <div 
              key={card.id} 
              className={`relative aspect-[2.5/3.5] bg-white rounded-xl overflow-hidden shadow-sm border-2 ${RARITY_STYLES[card.rarity].border} ${RARITY_STYLES[card.rarity].hoverShadow} transition-all duration-300 hover:scale-105 hover:z-10`}
            >
                <img src={card.imageUrl} className="w-full h-full object-cover" alt={card.name} />
                
                {/* Minimal Label */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-2 border-t border-slate-100">
                    <span className="text-[10px] font-bold uppercase truncate block text-slate-800">{card.name}</span>
                </div>
            </div>
        ))}
    </div>
  );
};

export default CardPool;
