import { AgentStatusUpdate, AgentResult } from './agent';
import { AuditReport } from './audit';
import { AgentType } from './agent';

export type StreamResponse = 
  | AgentStatusUpdate 
  | AgentResult 
  | AuditReport
  | { type: 'error'; message: string; agent?: AgentType };
