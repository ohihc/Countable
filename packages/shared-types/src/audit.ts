import { UUID, ConfidenceScore } from './common';
import { FileData } from './document';

export interface AuditRequest {
  files: FileData[];
  sessionId?: UUID;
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
