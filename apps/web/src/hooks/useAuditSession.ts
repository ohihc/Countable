import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import type { AuditSession, LocalFileReference, SessionStatus } from '@repo/shared-types';

interface UseAuditSessionReturn {
  // Single session (when sessionId provided)
  session: AuditSession | null;
  
  // List operations (always available)
  sessions: AuditSession[] | undefined;
  recentSessions: AuditSession[] | undefined;
  
  // CRUD operations
  createSession: (files: LocalFileReference[]) => Promise<string | null>;
  addDocuments: (sessionId: string, files: LocalFileReference[]) => Promise<void>;
  updateSession: (sessionId: string, updates: Partial<AuditSession>) => Promise<void>;
  updateStatus: (sessionId: string, status: SessionStatus) => Promise<void>;
  deleteSession: (sessionId: string) => Promise<void>;
  getSessionById: (sessionId: string) => Promise<AuditSession | undefined>;
  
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
export function useAuditSession(sessionId?: string, limit = 20): UseAuditSessionReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reactive query for single session (when sessionId provided)
  const session = useLiveQuery(
    () => (sessionId ? db.auditSessions.get(sessionId) : Promise.resolve(undefined)),
    [sessionId]
  ) as AuditSession | undefined ?? null;

  // Reactive query for all sessions (always available)
  const sessions = useLiveQuery(
    () => db.auditSessions.orderBy('createdAt').reverse().toArray()
  );

  // Reactive query for recent sessions (limited)
  const recentSessions = useLiveQuery(
    () => db.auditSessions.orderBy('createdAt').reverse().limit(limit).toArray(),
    [limit]
  );

  /**
   * Create a new audit session
   * Use Case 1: Initial file upload
   */
  const createSession = async (files: LocalFileReference[]): Promise<string | null> => {
    if (!files.length) {
      setError('No files provided');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const localSessionId = crypto.randomUUID();
      const now = new Date();

      const newSession: AuditSession = {
        id: localSessionId,
        sessionId: '', // Backend session ID comes later
        status: 'created',
        createdAt: now,
        updatedAt: now,
        files,
        agentUpdates: [],
      };

      await db.auditSessions.add(newSession);
      return localSessionId;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create session';
      setError(errorMessage);
      console.error('Error creating audit session:', err);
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
    files: LocalFileReference[]
  ): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const existingSession = await db.auditSessions.get(targetSessionId);
      
      if (!existingSession) {
        throw new Error('Session not found');
      }

      // Append new files to existing files array
      const updatedFiles = [...existingSession.files, ...files];

      await db.auditSessions.update(targetSessionId, {
        files: updatedFiles,
        updatedAt: new Date(),
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add documents';
      setError(errorMessage);
      console.error('Error adding documents to session:', err);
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
    updates: Partial<AuditSession>
  ): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      await db.auditSessions.update(targetSessionId, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update session';
      setError(errorMessage);
      console.error('Error updating session:', err);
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
    status: SessionStatus
  ): Promise<void> => {
    await updateSession(targetSessionId, { status });
  };

  /**
   * Get session by ID (non-reactive)
   * Useful for one-time lookups without subscribing to changes
   */
  const getSessionById = async (targetSessionId: string): Promise<AuditSession | undefined> => {
    return db.auditSessions.get(targetSessionId);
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
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete session';
      setError(errorMessage);
      console.error('Error deleting session:', err);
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
    
    // States
    isLoading,
    error,
  };
}
