import type { AgentStatusUpdate, AgentResult, AgentType } from "./agent";
import type { AuditReport } from "./audit";

export enum AgentEventType {
  Start = "agent_start",
  Complete = "agent_complete",
  Error = "agent_error",
  Progress = "progress",
  SessionStarted = "session_started",
  SessionPending = "session_pending",
  SessionCompleted = "session_completed",
}

export interface AuditStreamUpdate {
  type: AgentEventType;
  agent: string;
  message: string;
  data?: any;
  timestamp: string;
}

export type StreamResponse =
  | AuditStreamUpdate
  | AgentStatusUpdate
  | AgentResult
  | AuditReport
  | { type: "error"; message: string; agent?: AgentType };
