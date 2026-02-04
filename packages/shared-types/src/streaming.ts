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
  // type: AgentEventType;
  // agent: string;
  // message: string;
  // // data?: any;
  // timestamp: string;

  status: "processing" | "processed";
  data: {
    phase: number;
    message: string;
    action: "render_ui" | "auto_continue";
    requiresUserApproval: boolean;
    nextInteractionGoal: string;
    progress: {
      steps: Array<{
        id: string;
        label: string;
        status: "pending" | "current" | "completed";
      }>;
    };
    uiComponent: string;
    uiComponentData: any;
    arguments?: object;
    agentResult?: object;
  };
  datetime: Date;
  interactionId: string;
}

export type StreamResponse = AuditStreamUpdate;
