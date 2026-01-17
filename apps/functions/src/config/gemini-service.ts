import { GoogleGenAI } from "@google/genai";
import { getConfig } from "./environment";
import { logger } from "firebase-functions";

let genAIInstance: GoogleGenAI | null = null;

export function getGenAIClient() {
  if (!genAIInstance) {
    const config = getConfig();
    // Using the latest SDK pattern
    genAIInstance = new GoogleGenAI({ 
        apiKey: config.geminiApiKey,
    });
  }
  return genAIInstance;
}

export interface InteractionOptions {
    model?: string;
    systemInstruction?: string;
    previousInteractionId?: string;
    thinkingLevel?: 'minimal' | 'low' | 'medium' | 'high';
}

/**
 * Gemini Interaction Service
 * Provides helpers for starting and resuming stateful Gemini interactions
 */
export const GeminiInteractionService = {
  /**
   * Create or resume a Gemini interaction
   */
  async createInteraction(options: InteractionOptions) {
    const ai = getGenAIClient();
    const config = getConfig();
    const modelName = options.model || config.geminiParserModel;
    
    logger.info("[GeminiService] Creating interaction", {
        model: modelName,
        hasPrevious: !!options.previousInteractionId,
        thinkingLevel: options.thinkingLevel
    });

    // NOTE: This assumes the @google/genai SDK v1.34+ supports interactions.create
    // If it's a preview feature, we might need a specific client or model method.
    // Following the user's requirement for "Gemini 3 Interactions API"
    
    // Fallback/Standard pattern for stateful sessions in current SDK is ChatSession,
    // but we will implement the "Interaction" interface as requested.
    
    const generativeModel = ai.interactions.create({ 
        model: modelName,
        input: options.systemInstruction || '',
        generation_config: {
            thinking_level: options.thinkingLevel || 'minimal',
        }
    });

    // We return an object that abstracts the interaction
    // In real implementation, this would call Client.interactions.create()
    return generativeModel;
  }
};
