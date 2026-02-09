import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../lib/db";
import {
  SessionStatus,
  type AuditSession,
  type LocalFileReference,
} from "@repo/shared-types";

interface UseAuditSessionReturn {
  // Single session (when sessionId provided)
  session: AuditSession | null;

  // List operations (always available)
  sessions: AuditSession[] | undefined;
  recentSessions: AuditSession[] | undefined;

  // CRUD operations
  createSession: () => Promise<string | null>;
  addDocuments: (
    sessionId: string,
    files: LocalFileReference[],
  ) => Promise<void>;
  updateSession: (
    sessionId: string,
    updates: Partial<AuditSession>,
  ) => Promise<void>;
  updateStatus: (sessionId: string, status: SessionStatus) => Promise<void>;
  deleteSession: (sessionId: string) => Promise<void>;
  getSessionById: (sessionId: string) => Promise<AuditSession | undefined>;

  // File operations
  saveSessionFiles: (sessionId: string, files: File[]) => Promise<void>;
  loadSessionFiles: (
    sessionId: string,
    handled?: boolean,
  ) => Promise<File[] | null>;
  markFilesAsHandled: (sessionId: string, fileNames: string[]) => Promise<void>;

  // States
  isLoading: boolean;
  error: string | null;
}

/**
 * Unified hook for managing audit sessions in IndexedDB
 * Handles both single session management and list operations
 *
 * @param sessionId - Optional session ID for single session management
 * @param limit - Optional limit for recent sessions list (default: 20)
 *
 * @example
 * // List view + create new session
 * const { sessions, createSession, deleteSession } = useAuditSession();
 *
 * @example
 * // Single session management + updates
 * const { session, addDocuments, updateStatus } = useAuditSession(sessionId);
 *
 * @example
 * // Both list and single (e.g., sidebar + detail view)
 * const { sessions, session, createSession, updateSession } = useAuditSession(currentId);
 */
export function useAuditSession(
  sessionId?: string,
  limit = 20,
): UseAuditSessionReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reactive query for single session (when sessionId provided)
  const session =
    (useLiveQuery(
      () =>
        sessionId
          ? db.auditSessions.get(sessionId)
          : Promise.resolve(undefined),
      [sessionId],
    ) as AuditSession | undefined) ?? null;

  // Reactive query for all sessions (always available)
  const sessions = useLiveQuery(() =>
    db.auditSessions.orderBy("createdAt").reverse().toArray(),
  );

  // Reactive query for recent sessions (limited)
  const recentSessions = useLiveQuery(
    () =>
      db.auditSessions.orderBy("createdAt").reverse().limit(limit).toArray(),
    [limit],
  );

  /**
   * Create a new audit session
   * Use Case 1: Initial file upload
   */
  const createSession = async (): Promise<string | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const localSessionId = crypto.randomUUID();
      const now = new Date();

      const newSession: AuditSession = {
        id: localSessionId,
        sessionId: "", // Backend session ID comes later
        status: SessionStatus.Created,
        createdAt: now,
        updatedAt: now,
        files: [],
        agentUpdates: [],
      };

      await db.auditSessions.add(newSession);
      return localSessionId;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create session";
      setError(errorMessage);
      console.error("Error creating audit session:", err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Add documents to existing session
   * Use Case 2: Iterative document upload (GH-012)
   */
  const addDocuments = async (
    targetSessionId: string,
    files: LocalFileReference[],
  ): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const existingSession = await db.auditSessions.get(targetSessionId);

      if (!existingSession) {
        throw new Error("Session not found");
      }

      // Append new files to existing files array
      const updatedFiles = [...existingSession.files, ...files];

      await db.auditSessions.update(targetSessionId, {
        files: updatedFiles,
        updatedAt: new Date(),
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to add documents";
      setError(errorMessage);
      console.error("Error adding documents to session:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update session with partial data
   * Generic update method for any session field
   */
  const updateSession = async (
    targetSessionId: string,
    updates: Partial<AuditSession>,
  ): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      await db.auditSessions.update(targetSessionId, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update session";
      setError(errorMessage);
      console.error("Error updating session:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update session status
   * Convenience method for common status updates
   */
  const updateStatus = async (
    targetSessionId: string,
    status: SessionStatus,
  ): Promise<void> => {
    await updateSession(targetSessionId, { status });
  };

  /**
   * Get session by ID (non-reactive)
   * Useful for one-time lookups without subscribing to changes
   */
  const getSessionById = async (
    targetSessionId: string,
  ): Promise<AuditSession | undefined> => {
    return db.auditSessions.get(targetSessionId);
  };

  /**
   * Save files to IndexedDB for resume capability
   * Stores file blobs so interrupted audits can be resumed
   */
  const saveSessionFiles = async (
    targetSessionId: string,
    files: File[],
  ): Promise<void> => {
    try {
      if (files.length > 0) {
        const sessionFiles = await Promise.all(
          files.map(async (file) => {
            // Store raw ArrayBuffer so Safari avoids Blob/File serialization bugs
            const arrayBuffer = await file.arrayBuffer();

            return {
              sessionId: targetSessionId,
              fileBlob: arrayBuffer,
              fileName: file.name,
              fileType: file.type,
              fileSize: file.size,
              storedAt: new Date(),
              handled: false,
            };
          }),
        );

        await db.storedFiles.bulkPut(sessionFiles);
        console.log(
          `[useAuditSession] ${files.length} files saved to IndexedDB`,
        );

        const existingSession = await db.auditSessions.get(targetSessionId);
        if (existingSession) {
          const fileReferences: LocalFileReference[] = files.map((file) => ({
            id: crypto.randomUUID(),
            name: file.name,
            type: file.type,
            size: file.size,
            uploadedAt: new Date(),
            handled: false,
          }));

          await db.auditSessions.update(targetSessionId, {
            files: [...existingSession.files, ...fileReferences],
            updatedAt: new Date(),
          });

          console.log(
            `[useAuditSession] ${fileReferences.length} file metadata added to session`,
          );
        }
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to save files";
      setError(errorMessage);
      console.error("Error saving session files:", err);
      throw err;
    }
  };

  /**
   * Load files from IndexedDB
   * Returns files if found, null if not found
   * @param targetSessionId Session ID to load files from
   * @param handled Optional filter for handled status
   */
  const loadSessionFiles = async (
    targetSessionId: string,
    handled?: boolean,
  ): Promise<File[] | null> => {
    try {
      let collection = db.storedFiles
        .where("sessionId")
        .equals(targetSessionId);

      if (handled !== undefined) {
        collection = collection.filter((f) => f.handled === handled);
      }

      const storedFiles = await collection.toArray();

      if (!storedFiles || storedFiles.length === 0) {
        return null;
      }

      // Convert Blob back to File
      const files = storedFiles.map((storedFile) => {
        const payload =
          storedFile.fileBlob instanceof Blob
            ? storedFile.fileBlob
            : new Blob([storedFile.fileBlob], {
                type: storedFile.fileType || "application/octet-stream",
              });

        return new File([payload], storedFile.fileName, {
          type: storedFile.fileType,
        });
      });

      console.log(
        `[useAuditSession] ${files.length} files loaded from IndexedDB`,
      );
      return files;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load files";
      setError(errorMessage);
      console.error("Error loading session files:", err);
      return null;
    }
  };

  /**
   * Mark files as handled
   * Updates the handled flag for specific files in a session
   */
  const markFilesAsHandled = async (
    targetSessionId: string,
    fileNames: string[],
  ): Promise<void> => {
    try {
      await db.transaction(
        "rw",
        [db.storedFiles, db.auditSessions],
        async () => {
          // 1. Update storedFiles (blobs)
          await Promise.all(
            fileNames.map((fileName) =>
              // @ts-ignore - Compound index update
              db.storedFiles.update([targetSessionId, fileName] as any, {
                handled: true,
              }),
            ),
          );

          // 2. Update auditSessions (metadata)
          // This triggers useLiveQuery updates for the session object
          const session = await db.auditSessions.get(targetSessionId);
          if (session) {
            const updatedFiles = session.files.map((f) =>
              fileNames.includes(f.name) ? { ...f, handled: true } : f,
            );
            await db.auditSessions.update(targetSessionId, {
              files: updatedFiles,
            });
          }
        },
      );
      console.log(
        `[useAuditSession] marked ${fileNames.length} files as handled`,
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update file status";
      setError(errorMessage);
      console.error("Error updating file status:", err);
      throw err;
    }
  };

  /**
   * Delete session by ID
   * Removes session from IndexedDB
   */
  const deleteSession = async (targetSessionId: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      await db.auditSessions.delete(targetSessionId);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to delete session";
      setError(errorMessage);
      console.error("Error deleting session:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // Single session
    session,

    // List operations
    sessions,
    recentSessions,

    // CRUD operations
    createSession,
    addDocuments,
    updateSession,
    updateStatus,
    deleteSession,
    getSessionById,

    // File operations
    saveSessionFiles,
    loadSessionFiles,
    markFilesAsHandled,

    // States
    isLoading,
    error,
  };
}
