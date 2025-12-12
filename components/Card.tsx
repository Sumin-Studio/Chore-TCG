import React from 'react';
import { motion } from 'framer-motion';
import { CardData } from '../types';
import { CARD_TEMPLATES, NOISE_SVG_DATA_URI } from '../constants';

interface CardProps {
  data: CardData;
  index: number; // For stagger animation
}

const Card: React.FC<CardProps> = ({ data, index }) => {
  const templateSrc = CARD_TEMPLATES[data.rarity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: 10 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative w-[320px] h-[448px] shrink-0 mx-auto group drop-shadow-2xl"
      style={{ perspective: '1000px' }}
    >
        {/* === LAYER 1: CARD TEMPLATE (FRAME) === */}
        {/* This acts as the container reference. Everything is absolute relative to this. */}
        <div className="absolute inset-0 z-20 pointer-events-none">
             <img 
                src={templateSrc} 
                alt={`${data.rarity} Frame`} 
                className="w-full h-full object-contain"
             />
        </div>

        {/* === LAYER 2: CHARACTER IMAGE === */}
        {/* Masked exactly over the 'Purple Box' area. 
            Estimations based on provided visual:
            Top: ~13%
            Left: ~8%
            Width: ~84%
            Height: ~55% 
        */}
        <div 
            className="absolute z-10 overflow-hidden bg-slate-200"
            style={{
                top: '12.5%', 
                left: '7.5%', 
                width: '85%', 
                height: '55.5%',
                borderRadius: '8px' // Slight rounding to match frame inner corner
            }}
        >
            <img 
                src={data.imageUrl} 
                alt={data.name} 
                className="w-full h-full object-cover"
            />
            {/* Overlay Noise Texture for Riso effect */}
            <div 
                className="absolute inset-0 opacity-15 pointer-events-none mix-blend-multiply" 
                style={{ backgroundImage: `url("${NOISE_SVG_DATA_URI}")` }} 
            />
        </div>

        {/* === LAYER 3: TEXT OVERLAYS === */}
        
        {/* HEADING */}
        {/* Aligned right of the Rarity Pill. Top area. */}
        <div 
            className="absolute z-30 flex items-center"
            style={{
                top: '5.5%',
                left: '32%', // To clear the Rarity Pill graphic
                right: '6%',
                height: '6%'
            }}
        >
            <h3 className="font-mono font-bold text-[#202020] text-[15px] leading-tight truncate tracking-tight">
                {data.name}
            </h3>
        </div>

        {/* DESCRIPTION */}
        {/* Bottom area below image. Multi-line wrap. */}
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

export default Card;