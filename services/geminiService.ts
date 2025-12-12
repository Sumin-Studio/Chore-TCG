import { GoogleGenAI, Type } from "@google/genai";
import { Rarity } from "../types";
import { FIXED_ART_STYLE, CHARACTER_ARCHETYPES, RARITY_COLOR_PALETTES } from "../constants";

// Ensure the API key is available. 
const apiKey = typeof process !== 'undefined' && process.env && process.env.API_KEY ? process.env.API_KEY : '';

const ai = new GoogleGenAI({ apiKey });

/**
 * Generates an image for a chore card based on a prompt.
 * Uses gemini-2.5-flash-image ("Nano Banana" equivalent).
 */
export const generateCardArt = async (prompt: string, rarity: Rarity): Promise<string> => {
  if (!apiKey) {
    console.warn("No API Key provided, returning placeholder.");
    return `https://picsum.photos/400/600?random=${Math.random()}`;
  }

  try {
    const colorPalette = RARITY_COLOR_PALETTES[rarity];
    const characterType = CHARACTER_ARCHETYPES[Math.floor(Math.random() * CHARACTER_ARCHETYPES.length)];

    const fullPrompt = `A Gritty Raw Ink Sketch of a ${characterType}.
    
    ACTION: The character is performing the task: "${prompt}".
    CONTEXT: They should be doing this chore in an exaggerated, cool way.
    
    COLOR PALETTE:
    Saturated warm-cool palette.
    The BACKGROUND is strictly: ${colorPalette}. It must look like paper stained with marker.
    
    STYLE RULES:
    ${FIXED_ART_STYLE}
    
    CRITICAL:
    1. Background color MUST match the requested palette (${colorPalette}).
    2. Art Style MUST be Messy, Scribbly, and Hand-Drawn.
    3. Character MUST be doing the specific task: "${prompt}".
    4. NO GAS MASKS. Faces visible (cool expression).
    5. NO TEXT in the image.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: fullPrompt }],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image generation failed:", error);
    return `https://picsum.photos/400/600?random=${Math.random()}`;
  }
};

/**
 * Generates a witty description for a chore.
 * Uses gemini-2.5-flash.
 */
export const generateFlavorText = async (choreName: string): Promise<string> => {
  if (!apiKey) return "A task that must be done.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, witty, 1-sentence flavor text for a trading card about the chore: "${choreName}". Keep it under 15 words.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                flavorText: { type: Type.STRING }
            }
        }
      }
    });

    const json = JSON.parse(response.text || '{}');
    return json.flavorText || "A mysterious task awaits.";
  } catch (error) {
    console.error("Text generation failed:", error);
    return "Do this chore with honor.";
  }
};