import { AgentContext } from '../types/internal.types';

export interface PhaseState {
  phase: string;
  previousResults: Record<string, any>;
  context: AgentContext;
}

export interface RoutingDecision {
  nextAgent: string;
  reason: string;
  confidence: number;
}

export class GeminiRouter {
  constructor() {
    // Initialize Gemini API client here
  }

  async decideNextAgent(state: PhaseState): Promise<RoutingDecision> {
    throw new Error('Method not implemented.');
  }
}
