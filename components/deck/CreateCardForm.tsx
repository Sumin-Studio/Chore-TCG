import React, { useState } from 'react';
import { useStore } from '../../services/store';
import { generateCardArt, generateFlavorText } from '../../services/geminiService';
import { Rarity } from '../../types';
import { RARITY_WEIGHTS, RARITY_COLOR_PALETTES } from '../../constants';
import Button from '../ui/Button';
import Input from '../ui/Input';

const CreateCardForm: React.FC = () => {
  const { addCard } = useStore();
  const [name, setName] = useState('');
  const [rarity, setRarity] = useState<Rarity>(Rarity.COMMON);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);

    try {
      const [imageUrl, description] = await Promise.all([
        generateCardArt(name, rarity),
        generateFlavorText(name)
      ]);

      addCard({
        id: Math.random().toString(36).substr(2, 9),
        name,
        description,
        imageUrl,
        rarity,
        weight: RARITY_WEIGHTS[rarity]
      });
      
      setName('');
    } catch (err) {
      console.error(err);
      alert("Failed to generate card.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white p-6 border-4 border-black shadow-hard relative overflow-hidden group">
      {/* Decorative Strip */}
      <div className="absolute top-0 left-0 w-full h-4 bg-acid-green border-b-4 border-black"></div>
      
      <div className="mt-4 mb-6">
        <h2 className="text-3xl font-black uppercase italic transform -skew-x-6">
          <span className="bg-black text-white px-2">New</span> Chore
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <Input
          label="TASK NAME"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. TAKE OUT TRASH"
          disabled={loading}
        />
        
        <div className="bg-slate-100 p-4 border-2 border-black border-dashed">
          <label className="block text-xs font-bold text-black uppercase mb-2 bg-acid-yellow inline-block px-1">RARITY SELECT</label>
          <div className="grid grid-cols-2 gap-3">
            {Object.values(Rarity).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRarity(r)}
                className={`p-2 text-xs font-black uppercase border-2 transition-all ${
                  rarity === r 
                  ? 'bg-black text-white border-black shadow-hard-sm translate-x-[-2px] translate-y-[-2px]' 
                  : 'bg-white text-slate-500 border-slate-300 hover:border-black hover:text-black'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <Button 
            type="submit" 
            isLoading={loading} 
            loadingText="GENERATING..."
            disabled={!name}
            className="bg-acid-pink"
        >
            GENERATE CARD
        </Button>
      </form>
      
      {/* Background Graphic */}
      <div className="absolute -bottom-10 -right-10 text-9xl opacity-5 pointer-events-none select-none">
        ✍️
      </div>
    </section>
  );
};

export default CreateCardForm;