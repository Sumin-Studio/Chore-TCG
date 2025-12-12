
import { Rarity } from './types';

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  [Rarity.COMMON]: 50,
  [Rarity.UNCOMMON]: 30,
  [Rarity.RARE]: 15,
  [Rarity.LEGENDARY]: 5,
};

// --- CONFIGURATION ---

// THE GOLDEN PATH
// I have normalized the paths. 
// Please place your images in: [ProjectRoot]/public/assets/frames/
export const CARD_TEMPLATES: Record<Rarity, string> = {
  [Rarity.COMMON]: '/assets/frames/common.png',
  [Rarity.UNCOMMON]: '/assets/frames/uncommon.png',
  [Rarity.RARE]: '/assets/frames/rare.png',
  [Rarity.LEGENDARY]: '/assets/frames/legendary.png',
};

export const NOISE_SVG_DATA_URI = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;

export const RARITY_STYLES: Record<Rarity, { border: string; bg: string; text: string; glow: string; hoverShadow: string }> = {
  [Rarity.COMMON]: {
    border: 'border-slate-400',
    bg: 'bg-slate-950',
    text: 'text-slate-300',
    glow: 'shadow-[0_0_10px_rgba(148,163,184,0.3)]',
    hoverShadow: 'hover:shadow-[0_0_15px_rgba(148,163,184,0.5)]',
  },
  [Rarity.UNCOMMON]: {
    border: 'border-blue-400',
    bg: 'bg-blue-950',
    text: 'text-blue-300',
    glow: 'shadow-[0_0_15px_rgba(96,165,250,0.4)]',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(96,165,250,0.6)]',
  },
  [Rarity.RARE]: {
    border: 'border-emerald-500',
    bg: 'bg-emerald-950',
    text: 'text-emerald-300',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.5)]',
    hoverShadow: 'hover:shadow-[0_0_25px_rgba(16,185,129,0.7)]',
  },
  [Rarity.LEGENDARY]: {
    border: 'border-purple-500',
    bg: 'bg-purple-950',
    text: 'text-purple-200',
    glow: 'shadow-[0_0_30px_rgba(168,85,247,0.8)]',
    hoverShadow: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.9)]',
  },
};

export const RARITY_COLOR_PALETTES: Record<Rarity, string> = {
  [Rarity.COMMON]: "Cool Grey #94a3b8",
  [Rarity.UNCOMMON]: "Electric Blue #3b82f6",
  [Rarity.RARE]: "Toxic Green #22c55e",
  [Rarity.LEGENDARY]: "Royal Purple #a855f7",
};

export const CHARACTER_ARCHETYPES = [
  "Kid in oversized techwear jacket and cargo pants",
  "Character with cropped hoodie and baggy parachute pants",
  "Skater with layered shirts and chunky platform sneakers",
  "Character in cyber-y2k mesh top and wide-leg jeans",
  "Individual with futuristic visor glasses (not mask) and utility vest",
  "Slouchy posture kid with headphones and tactical belt"
];

// Hardcoded Art Style - Gritty Raw Ink Sketch
export const FIXED_ART_STYLE = `
  style_name: Very Rough Ink Sketch / Gritty Concept Art.
  medium: Traditional Ink Pen on Paper + Alcohol Markers.
  lineart: EXTREMELY MESSY. Scribbly, loose, rapid strokes. Overshot lines. Construction lines visible. Ink splatters. NO clean vectors.
  shading: Scribbled hatching, rough marker fills. High contrast.
  anatomy: Angular, exaggerated, blocky hands/feet. Dynamic poses.
  coloring: Saturated, messy application. Bleeding edges.
  vibe: Underground punk zine, rebellious, unfinished, raw.
  background: Solid color with heavy paper texture and ink grime.
  NEGATIVE_PROMPT: digital art, vector, smooth lines, clean, polished, 3d, realistic, blurry, airbrush, gradient, perfect, gas mask, furry, animal, text, watermark, cute, chibi, sticker.
`;
