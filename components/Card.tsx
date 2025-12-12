import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CardData } from '../types';
import { CARD_TEMPLATES, NOISE_SVG_DATA_URI, RARITY_STYLES } from '../constants';

interface CardProps {
  data: CardData;
  index: number;
}

export const Card: React.FC<CardProps> = ({ data, index }) => {
  const [hasError, setHasError] = useState(false);

  // 1. Get the exact path defined in constants
  const frameSrc = CARD_TEMPLATES[data.rarity];
  
  // 2. Get style configs
  const styles = RARITY_STYLES[data.rarity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: 10 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative w-[320px] h-[448px] shrink-0 mx-auto group drop-shadow-2xl transition-shadow duration-500 ${styles.glow} will-change-transform`}
      style={{ perspective: '1000px' }}
    >
        {/* === LAYER 1: CARD TEMPLATE (FRAME) === */}
        <div className="absolute inset-0 z-20 pointer-events-none">
             {!hasError ? (
                 <img 
                    src={frameSrc} 
                    alt={`${data.rarity} Frame`} 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                        console.error(`[Card Error] Could not load image at: ${frameSrc}`);
                        setHasError(true);
                    }}
                 />
             ) : (
                 // ERROR STATE: Visual Debugger
                 <div className="w-full h-full border-4 border-red-500 bg-red-100/90 flex flex-col items-center justify-center p-4 text-center z-50">
                     <span className="text-3xl mb-2">📂</span>
                     <h3 className="font-bold text-red-600 text-sm uppercase mb-1">Missing File</h3>
                     <p className="font-mono text-[10px] text-red-800 break-all bg-white p-2 border border-red-200 mb-2">
                        {frameSrc}
                     </p>
                     <div className="text-[10px] text-left bg-white p-2 border border-red-200">
                        <p className="font-bold mb-1">Please create this folder:</p>
                        <code className="block bg-slate-100 p-1 mb-2">public/assets/frames/</code>
                        <p className="font-bold mb-1">And add this file:</p>
                        <code className="block bg-slate-100 p-1">{data.rarity.toLowerCase()}.png</code>
                     </div>
                 </div>
             )}
        </div>

        {/* === LAYER 2: CHARACTER IMAGE === */}
        <div 
            className="absolute z-10 overflow-hidden bg-slate-200"
            style={{
                top: '12.5%', 
                left: '7.5%', 
                width: '85%', 
                height: '55.5%',
                borderRadius: '8px'
            }}
        >
            <img 
                src={data.imageUrl} 
                alt={data.name} 
                className="w-full h-full object-cover"
            />
            <div 
                className="absolute inset-0 opacity-15 pointer-events-none mix-blend-multiply" 
                style={{ backgroundImage: `url("${NOISE_SVG_DATA_URI}")` }} 
            />
        </div>

        {/* === LAYER 3: TEXT OVERLAYS === */}
        <div 
            className="absolute z-30 flex items-center"
            style={{
                top: '5.5%',
                left: '32%', 
                right: '6%',
                height: '6%'
            }}
        >
            <h3 className="font-mono font-bold text-[#202020] text-[15px] leading-tight truncate tracking-tight">
                {data.name}
            </h3>
        </div>

        <div 
            className="absolute z-30 overflow-hidden"
            style={{
                top: '71%',
                left: '9%',
                right: '9%',
                bottom: '8%'
            }}
        >
            <p className="font-mono font-normal text-[#202020] text-[13px] leading-snug break-words whitespace-pre-wrap">
                {data.description}
            </p>
        </div>
    </motion.div>
  );
};
