import { AgentType } from "../agent";

export type StartAuditDTO = {
  sessionId: string;
  files?: Array<{
    content: string;
    mimeType: string;
    filename: string;
  }>;
};

export type StreamResponseDTO =
  | AwaitingConfirmationResponse
  | InformationResponseDTO
  | ErrorResponseDTO;

export enum ResponseType {
  Information = "information",
  AwaitingConfirmation = "awaiting_confirmation",
  Error = "error",
}

interface StreamResponseBase {
  type: ResponseType;
  agent: AgentType;
  message: string;
  timestamp: string;
}

export type AwaitingConfirmationResponse = StreamResponseBase & {
  type: ResponseType.AwaitingConfirmation;
  decision: RoutingDecision;
  message: string;
  sessionContext: {
    currentPhase: string;
    completedAgents: string[];
    pendingAgents: string[];
    canOverride: boolean;
  };
};

export interface RoutingDecision {
  nextAgent: AgentType | "COMPLETE" | "WAITING_FOR_DOCUMENTS";
  reason: string; // Human-readable explanation (2-3 sentences)
  confidence: number; // 0-1
  estimatedDuration?: number; // Seconds
  alternatives?: {
    // Alternative agents considered
    agent: AgentType;
    reason: string;
    confidence: number;
  }[];
  metadata?: {
    priority?: "high" | "medium" | "low";
    canOverride?: boolean;
    riskLevel?: "safe" | "caution" | "risky";
    [key: string]: any;
  };
}

export type ErrorResponseDTO = StreamResponseBase & {
  type: ResponseType.Error;
};

export type InformationResponseDTO = StreamResponseBase & {
  type: ResponseType.Information;
  message: string;
};
