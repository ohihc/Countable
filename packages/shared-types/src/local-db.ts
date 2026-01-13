import { UUID, OperationStatus } from './common';
import { StreamResponse } from './streaming';

export interface AuditSession {
  id: UUID;
  sessionId: string;
  status: OperationStatus;
  createdAt: Date;
  updatedAt: Date;
  agentUpdates: StreamResponse[];
}

export interface CountableDatabase {
  auditSessions: AuditSession;
}
