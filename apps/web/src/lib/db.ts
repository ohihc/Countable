import Dexie, { type EntityTable } from 'dexie';
import type { AuditSession, UserPreferences, SessionFile } from '@repo/shared-types';

/**
 * Countable IndexedDB Database
 * Local-first storage for audit sessions and user preferences
 */
export class CountableDB extends Dexie {
  // Typed tables
  auditSessions!: EntityTable<AuditSession, 'id'>;
  userPreferences!: EntityTable<UserPreferences, 'id'>;
  sessionFiles!: EntityTable<SessionFile, 'sessionId'>;

  constructor() {
    super('CountableAuditDB');

    // Schema version 2 - added sessionFiles table
    this.version(2).stores({
      // auditSessions: indexed fields
      auditSessions: 'id, sessionId, status, createdAt, completedAt',
      
      // userPreferences: single record
      userPreferences: 'id',
      
      // sessionFiles: file blob storage for resume capability
      sessionFiles: 'sessionId, storedAt'
    });
  }
}

// Export singleton instance
export const db = new CountableDB();
