
export interface AgentContext {
  sessionId: string;
  userId: string;
  traceId: string;
  interactionId?: string; // Gemini Interaction ID
}

export interface AgentConfig {
  timeout: number;
  maxRetries: number;
  priority: 'high' | 'medium' | 'low';
}

export interface AgentExecResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  metadata?: {
    agent: string;
    duration: number;
    retries?: number;
  };
}
