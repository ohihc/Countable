import type { UUID } from "./common";
import type { StreamResponse } from "./streaming";
import type { AuditReport } from "./audit";

export enum SessionStatus {
  Created = "created",
  Uploading = "uploading",
  Streaming = "streaming",
  Pending = "pending",
  Completed = "completed",
  Error = "error",
  Cancelled = "cancelled",
  Proceed = "proceed",
}

/**
 * Local file reference (metadata only, no blob storage for hackathon)
 */
export interface LocalFileReference {
  id: UUID;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  checksum?: string;
  handled?: boolean;
}

/**
 * Session file blob storage (for resume capability)
 */
export interface SessionFile {
  sessionId: UUID;
  fileBlob: Blob | ArrayBuffer;
  fileName: string;
  fileType: string;
  fileSize: number;
  storedAt: Date;
  handled?: boolean;
}

/**
 * Session metadata
 */
export interface SessionMetadata {
  propertyAddress?: string;
  managingAgent?: string;
  totalCost?: number;
  year?: string;
  tags?: string[];
  notes?: string;
  // Temporary storage for parsed document data (until AuditReport schema is finalized)
  parsedData?: {
    lineItems: Array<{
      name: string;
      amount: number;
      category: string;
      year: number;
    }>;
    totalAmount: number;
    currency: string;
    documentType: string;
    metadata?: {
      itemCount: number;
      categories: string[];
      processingTime: number;
    };
  };
}

/**
 * Audit session stored in local IndexedDB
 */
export interface AuditSession {
  id: UUID; // Local ID (client-generated)
  sessionId: string; // Backend session ID (empty until backend responds)
  interactionId?: string; // Gemini Interaction ID
  status: SessionStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  files: LocalFileReference[];
  agentUpdates: StreamResponse[];
  report?: AuditReport;
  error?: string;
  metadata?: SessionMetadata;
  // Summary metrics for list views
  totalItems?: number;
  flaggedItems?: number;
  potentialSavings?: number;
}

/**
 * User preferences
 */
export interface UserPreferences {
  id: "default"; // Single record
  theme?: "light" | "dark" | "auto";
  defaultRegion?: string;
  notificationsEnabled?: boolean;
  autoSaveEnabled?: boolean;
  analyticsEnabled?: boolean;
  updatedAt: Date;
}

/**
 * Dexie database schema interface
 */
export interface CountableDatabase {
  auditSessions: AuditSession;
  userPreferences: UserPreferences;
  sessionFiles: SessionFile;
}
