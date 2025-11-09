
import { AIEngine, Outfit, Background } from './types';

// Placeholder for API keys. In a real app, these should be securely managed.
export const ENGINE_API_KEYS = {
  nanoBanana: "YOUR_NANO_BANANA_KEY",
  gemini: process.env.API_KEY, // Use environment variable for Gemini
  replicate: "YOUR_REPLICATE_KEY",
};

export const AI_ENGINE_OPTIONS = Object.values(AIEngine);
export const OUTFIT_OPTIONS = Object.values(Outfit);
export const BACKGROUND_OPTIONS = Object.values(Background);
