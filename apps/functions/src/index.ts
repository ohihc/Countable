import { onRequest } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { getConfig } from './config/environment';

/**
 * Health check endpoint
 * 
 * Verifies Firebase Functions and environment configuration are working correctly.
 * Returns 200 OK with a JSON response including config status.
 * 
 * @example
 * GET http://127.0.0.1:5001/countable-e8c6e/us-central1/healthCheck
 * Response: { "status": "ok", "timestamp": "2026-01-14T...", "config": {...} }
 */
export const healthCheck = onRequest(
  {
    cors: true,
    region: 'us-central1',
  },
  (request, response) => {
    logger.info('Health check endpoint called', {
      method: request.method,
      path: request.path,
    });

    try {
      const config = getConfig();

      response.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        config: {
          environment: config.environment,
          projectId: config.projectId,
          geminiRouterModel: config.geminiRouterModel,
          geminiParserModel: config.geminiParserModel,
          hasApiKey: !!config.geminiApiKey,
          apiKeyPrefix: config.geminiApiKey.substring(0, 8) + '...',
        },
      });
    } catch (error) {
      logger.error('Health check failed - configuration error', { error });
      response.status(500).json({
        status: 'error',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
        hint: 'Check .env file exists with GEMINI_API_KEY, or set secret with: firebase functions:secrets:set GEMINI_API_KEY',
      });
    }
  }
);
