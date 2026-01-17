import { onCall, HttpsError } from "firebase-functions/v2/https";

import { logger } from "firebase-functions";
import { getConfig } from "./config/environment";
import { OrchestratorAgent } from "./agents/orchestrator";
import { AgentContext } from "./types/internal.types";
import { checkRateLimit } from "./middleware/rate-limiter";
import { logTelemetry } from "./middleware/telemetry";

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
    region: "us-central1",
  },
  (request) => {
    logger.info("Health check callable function called", {
      auth: request.auth?.uid,
      ip: request.rawRequest.ip,
    });

    try {
      const config = getConfig();

      return {
        status: "ok",
        timestamp: new Date().toISOString(),
        config: {
          environment: config.environment,
          projectId: config.projectId,
          geminiRouterModel: config.geminiRouterModel,
          geminiParserModel: config.geminiParserModel,
          hasApiKey: !!config.geminiApiKey,
          apiKeyPrefix: config.geminiApiKey.substring(0, 8) + "...",
        },
      };
    } catch (error) {
      logger.error("Health check failed - configuration error", { error });
      throw new HttpsError("internal", "Configuration error", {
        hint: "Check .env file exists with GEMINI_API_KEY, or set secret with: firebase functions:secrets:set GEMINI_API_KEY",
        originalError: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }
);

/**
 * Main audit function
 *
 * Orchestrates the multi-agent workflow to analyze property management costs.
 */
export const audit = onCall(
  {
    timeoutSeconds: 540, // 9 minutes max
    memory: "1GiB",
    region: "us-central1",
    cors: true,
  },
  async (request, response) => {
    const startTime = Date.now();

    // TODO: 1. Authentication check
    // if (!request.auth) {
    //   throw new HttpsError(
    //     'unauthenticated',
    //     'User must be authenticated'
    //   );
    // }
    const userId = request.auth?.uid || "anonymous";
    const data = request.data as any; // Cast for now, should use shared types

    // 2. Rate limiting
    await checkRateLimit(userId);

    // 3. Create context
    const context: AgentContext = {
      sessionId: data.sessionId || crypto.randomUUID(),
      userId,
      traceId: crypto.randomUUID(),
      interactionId: data.interactionId,
    };

    logTelemetry("audit_started", {
      userId,
      sessionId: context.sessionId,
      uploadType: data.uploadType,
      hasInteractionId: !!data.interactionId,
    });

    try {
      // 4. Instantiate Orchestrator
      const orchestrator = new OrchestratorAgent();

      // 5. Run workflow
      // Note: onCall does not support streaming responses directly to the client.
      // We collect all events and return them as an array (or partial result).
      // For true streaming, we would need to use onRequest or write to Firestore.
      const events = [];
      for await (const update of orchestrator.orchestrate(
        request.data,
        context
      )) {
        events.push(update);

        if (request.acceptsStreaming) {
          response?.sendChunk(update);
        }
      }

      logTelemetry("audit_completed", {
        sessionId: context.sessionId,
        duration: Date.now() - startTime,
      });

      return {
        success: true,
        events, // Returns full history of the operation
        sessionId: context.sessionId,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";

      logTelemetry("audit_failed", {
        sessionId: context.sessionId,
        error: message,
        duration: Date.now() - startTime,
      });

      throw new HttpsError("internal", message);
    }
  }
);
