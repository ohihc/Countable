import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { getConfig } from './config/environment';

/**
 * Health check callable function
 * 
 * Verifies Firebase Functions and environment configuration are working correctly.
 * Returns config status with automatic Firebase Auth token validation.
 * 
 * Benefits of callable functions:
 * - Automatic Firebase Auth token inclusion (request.auth)
 * - Automatic CORS handling
 * - Structured error handling with HttpsError
 * - Type-safe request/response
 * 
 * @example Client usage:
 * const result = await callFunction('healthCheck');
 * console.log(result.status, result.config);
 */
export const healthCheck = onCall(
  {
    cors: true,
    region: 'us-central1',
  },
  (request) => {
    logger.info('Health check callable function called', {
      auth: request.auth?.uid,
      ip: request.rawRequest.ip,
    });

    try {
      const config = getConfig();

      return {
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
      };
    } catch (error) {
      logger.error('Health check failed - configuration error', { error });
      throw new HttpsError(
        'internal',
        'Configuration error',
        {
          hint: 'Check .env file exists with GEMINI_API_KEY, or set secret with: firebase functions:secrets:set GEMINI_API_KEY',
          originalError: error instanceof Error ? error.message : 'Unknown error',
        }
      );
    }
  }
);
