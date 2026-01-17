import type { OperationStatus } from './common';

export type AgentType = 
  | 'Orchestrator' 
  | 'DocumentParser' 
  | 'StandardsAgent' 
  | 'MarketResearch' 
  | 'LearningAgent';

export interface AgentStatusUpdate {
  type: 'agent_status';
  agent: AgentType;
  status: OperationStatus;
  message: string;
  progress?: number;
  timestamp: string;
}

export interface AgentResult<T = any> {
  type: 'agent_result';
  agent: AgentType;
  data: T;
  confidence?: number;
  timestamp: string;
}
