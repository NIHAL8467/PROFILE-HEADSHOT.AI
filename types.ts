
export enum AIEngine {
  NanoBanana = 'Nano Banana',
  GeminiVision = 'Google Gemini Vision',
  Replicate = 'Replicate',
  CustomAPI = 'Custom API',
}

export enum Outfit {
  FormalSuit = 'Formal Suit 👔',
  BusinessCasual = 'Business Casual 👕',
  SmartCasual = 'Smart Casual 🧥',
  Custom = 'Custom... ✍️',
}

export enum Background {
  Studio = 'Studio Background 🏢',
  Office = 'Office (blurred) 🪟',
  Nature = 'Nature 🌳',
  Custom = 'Custom Upload 🌄',
  Random = 'Random Background 🎲',
}

export interface GenerationOptions {
  engine: AIEngine;
  removeBackground: boolean;
  outfit: Outfit;
  customOutfitPrompt?: string;
  background: Background;
  blurBackground: boolean;
  enhance: boolean;
  faceRetouch: boolean;
  studioLighting: boolean;
}

export interface GalleryItem {
  original: string;
  generated: string;
}
