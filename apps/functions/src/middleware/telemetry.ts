import { logger } from 'firebase-functions';

export function logTelemetry(event: string, metadata: Record<string, any>): void {
  // Structured logging for Cloud Logging capabilities
  logger.info(`[Telemetry] ${event}`, {
    timestamp: new Date().toISOString(),
    ...metadata
  });
}
