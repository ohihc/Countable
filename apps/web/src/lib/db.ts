import Dexie, { type EntityTable } from 'dexie';
import type { AuditSession, UserPreferences } from '@repo/shared-types';

/**
 * Countable IndexedDB Database
 * Local-first storage for audit sessions and user preferences
 */
export class CountableDB extends Dexie {
  // Typed tables
  auditSessions!: EntityTable<AuditSession, 'id'>;
  userPreferences!: EntityTable<UserPreferences, 'id'>;

  constructor() {
    super('CountableAuditDB');

    // Schema version 1
    this.version(1).stores({
      // auditSessions: indexed fields
      auditSessions: 'id, sessionId, status, createdAt, completedAt',
      
      // userPreferences: single record
      userPreferences: 'id'
    });
  }
}

// Export singleton instance
export const db = new CountableDB();
