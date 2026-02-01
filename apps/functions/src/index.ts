import { onCall, HttpsError } from "firebase-functions/v2/https";

import { logger } from "firebase-functions";
import {
  StartAuditDTO,
  StreamResponseDTO,
  ResponseType,
  AgentType,
} from "@repo/shared-types";

import { getConfig } from "./config/environment";
import { OrchestratorAgent as Orchestrator } from "./agents/orchestrator";
import { OrchestratorAgent } from "./agents/orchestrator-agent";
import { AgentContext, AgentExecResult } from "./types/internal.types";
import { checkRateLimit } from "./middleware/rate-limiter";
import { logTelemetry } from "./middleware/telemetry";
import { GeminiInteractionService } from "./config/gemini-service";
import {
  DocumentParserAgent,
  DocumentParserOutput,
} from "./agents/document-parser";
import { getInteraction, orchestrate } from "./orchestrator";
import {
  phase1Mocks,
  phase2Mocks,
  phase3Mocks,
  phase4Mocks,
  phase5_1_Mocks,
  phase5_2_Mocks,
  phase5_3_Mocks,
  phase6Mocks,
} from "./mocks";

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
  },
);


export const audit = onCall(
  {
    timeoutSeconds: 540, // 9 minutes max
    memory: "1GiB",
    region: "us-central1",
    cors: true,
  },
  async (request, response) => {
    // const routerInteraction = await orchestrate({ payload: request.data });
    // return {
    //   status: "ok",
    //   routerInteraction,
    // };

    const events = [];
    for await (const update of orchestrate({ payload: request.data })) {
      events.push(update);
      console.log("orchestrate update:", update);
      if (request.acceptsStreaming) {
        response?.sendChunk(update);
      }
    }

    return {
      success: true,
      events, // Returns full history of the operation
    };
  },
);

export const auditMock = onCall(
  {
    timeoutSeconds: 540, // 9 minutes max
    memory: "1GiB",
    region: "us-central1",
    cors: true,
  },
  async (request, response) => {
    let mockData;
    switch (request.data.interactionId) {
      case null:
      case undefined:
        mockData = phase1Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXSDJKX2FjU3FIS080bnNFUGxJMl8yUVE":
        mockData = phase2Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXSG1WX2FkVEpIUGpya2RVUDNaaTYwUVk":
        mockData = phase3Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXN0dwX2FiZUZJS0t2eE44UG1vUG84QVU":
        mockData = phase4Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRzNSX2FjMk5GTnFYMjhvUDhmQ1prUWs":
        mockData = phase5_1_Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQ25kX2FlWHFFNUtJdmRJUHo3dVMwQXc":
        mockData = phase5_2_Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXUEhoX2FZNlVIWXVXMjhvUDdfWGw4UVk":
        mockData = phase5_3_Mocks;
        break;
      case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRW5sX2FhS05FZHFYMjhvUDhmQ1prUWs":
        mockData = phase6Mocks;
        break;
    }

    if (!mockData) {
      throw new HttpsError("not-found", "Mock data not found");
    }

    if (request.acceptsStreaming) {
      for (const event of mockData.result.events) {
        const random = Math.floor(Math.random() * (3 - 1 + 1) + 1);
        console.log(`Sending mock event after ${random}s delay...`);
        await new Promise((resolve) =>
          setTimeout(
            resolve,
            random * 1000,
          ),
        );
        response?.sendChunk(event);
      }
    }

    return mockData;
  },
);

export const interaction = onCall(
  {
    timeoutSeconds: 540, // 9 minutes max
    memory: "1GiB",
    region: "us-central1",
    cors: true,
  },
  async (request, response) => {
    const interactionId = request.data.interactionId as string;

    const data = await getInteraction(interactionId);
    return data;
  },
);
