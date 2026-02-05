import { onCall, HttpsError } from "firebase-functions/v2/https";

import { logger } from "firebase-functions";
import { getConfig } from "./config/environment";
import { parseDocument } from "./agents/document-parser";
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
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSHFPQ2FmUGNFLTdldmRJUGtmRFZ1QTA":
        mockData = phase2Mocks;
        break;
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXLXFPQ2FadjVLcE95a2RVUHBOU05vUU0":
        mockData = phase3Mocks;
        break;
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSGFTQ2FjbkVBZk9Ra2RVUDA1ZlprUWM":
        mockData = phase4Mocks;
        break;
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXczZTQ2FhZWxLdEhqbnNFUHVfYVJ3UWs":
        mockData = phase5_1_Mocks;
        break;
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSXFXQ2FhX2lNS2k2eE44UG9JTFlxUTA":
        mockData = phase5_2_Mocks;
        break;
      // case "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXUEhoX2FZNlVIWXVXMjhvUDdfWGw4UVk":
      //   mockData = phase5_3_Mocks;
      //   break;
      case "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tpQ2FaaUVNdm45eE44UC01UFkwUVk":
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
        await new Promise((resolve) => setTimeout(resolve, random * 1000));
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

export const test = onCall(
  {
    timeoutSeconds: 540, // 9 minutes max
    memory: "1GiB",
    region: "us-central1",
    cors: true,
  },
  async (request) => {
    const agentResult = await parseDocument(request.data);
    return agentResult;
  },
);
