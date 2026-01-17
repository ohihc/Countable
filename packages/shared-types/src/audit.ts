import type { UUID, ConfidenceScore } from './common';
import type { FileData } from './document';

export interface AuditRequest {
  files: FileData[];
  sessionId?: UUID;
  interactionId?: string;
  uploadType: 'initial' | 'resume';
  options?: {
    includeStandards?: boolean;
    includeMarketResearch?: boolean;
  };
}

export interface FlaggedItem {
  id: UUID;
  category: string;
  description: string;
  currentCost: number;
  confidence: ConfidenceScore;
  evidence: string[];
}

export interface AuditReport {
  type: 'final_report';
  sessionId: string;
  flaggedItems: FlaggedItem[];
  timestamp: string;
}
