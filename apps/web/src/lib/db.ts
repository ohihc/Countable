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
  storedFiles!: EntityTable<SessionFile, 'sessionId'>;

  constructor() {
    super('CountableAuditDB');

    // Schema version 3 - updated sessionFiles to support multiple files and handled flag
    this.version(3).stores({
      // auditSessions: indexed fields
      auditSessions: 'id, sessionId, status, createdAt, completedAt',
      
      // userPreferences: single record
      userPreferences: 'id',
      
      // Drop old table to handle PK change
      sessionFiles: null,

      // New table with compound key
      storedFiles: '[sessionId+fileName], sessionId, handled, storedAt'
    });
  }
}

// Export singleton instance
export const db = new CountableDB();
