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

/**
 * Main audit function
 *
 * Orchestrates the multi-agent workflow to analyze property management costs.
 */
export const auditbak = onCall(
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
      const documentParserAgent = new DocumentParserAgent();

      const events = [];

      const result = await documentParserAgent.execute(data, {
        sessionId: context.sessionId,
        userId,
        traceId: context.traceId,
      });

      events.push({
        status: "completed",
        data: result,
        datetime: new Date().toISOString(),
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
    if (request.acceptsStreaming) {
      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processing",
            data: { message: "Determining next agent to invoke..." },
            datetime: "2026-01-24T15:47:24.054Z",
            interactionId: null,
          });
          resolve();
        }, 1000);
      });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processing",
            data: {
              message: "Invoking tool: DocumentParser...",
              arguments: {
                fileName: "undefined",
                fileSize: 0,
                fileType: "undefined",
              },
            },
            datetime: "2026-01-24T15:47:28.368Z",
            interactionId:
              "v1_ChdqLWwwYWUySkdJNkZ2ZElQOXNQV3FRZxIXai1sMGFlMkpHSTZGdmRJUDlzUFdxUWc",
          });
          resolve();
        }, 3000);
      });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processing",
            data: {
              message:
                "Tool DocumentParser completed, adding result to interaction...",
              agentResult: {
                success: true,
                lineItems: [
                  {
                    name: "Wages incl. N.I",
                    amount: 1310.18,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Office Costs (incl. IT)",
                    amount: 16.29,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Office / Concierge Space Service Charge Contribution",
                    amount: 0,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Training",
                    amount: 17.2,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Uniforms",
                    amount: 15.92,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Introductory Fee",
                    amount: 40.81,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Electricity",
                    amount: 998.84,
                    category: "Utilities",
                    year: 2024,
                  },
                  {
                    name: "Telephone & Internet",
                    amount: 3,
                    category: "Utilities",
                    year: 2024,
                  },
                  {
                    name: "Water (Common Areas)",
                    amount: 4.97,
                    category: "Utilities",
                    year: 2024,
                  },
                  {
                    name: "BMU Maintenance and Testing",
                    amount: 46.95,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Car park costs contribution",
                    amount: 0,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "CCTV & Access Control Maintenance",
                    amount: 15.68,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Cleaning: Materials and Light Bulbs",
                    amount: 13.12,
                    category: "Cleaning",
                    year: 2024,
                  },
                  {
                    name: "Cleaning: Windows & Façade",
                    amount: 206.02,
                    category: "Cleaning",
                    year: 2024,
                  },
                  {
                    name: "Communal Floor Cleaning",
                    amount: 13.28,
                    category: "Cleaning",
                    year: 2024,
                  },
                  {
                    name: "Communal Heating System Maintenance",
                    amount: 80.07,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Door Entry System Maintenance",
                    amount: 18.71,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Drainage Contract & Maintenance",
                    amount: 18.63,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
                    amount: 2.4,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Pest control costs",
                    amount: 1.92,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Façade sliding doors",
                    amount: 144.84,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Façade MaintenanceContract",
                    amount: 72.42,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Fire & Smoke Systems Maintenance",
                    amount: 37.69,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
                    amount: 12,
                    category: "Repairs",
                    year: 2024,
                  },
                  {
                    name: "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
                    amount: 24.14,
                    category: "Repairs",
                    year: 2024,
                  },
                  {
                    name: "General Repairs & Maintenance",
                    amount: 27.32,
                    category: "Repairs",
                    year: 2024,
                  },
                  {
                    name: "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
                    amount: 0,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Landscape Maintenance - Estate",
                    amount: 14.4,
                    category: "Gardening",
                    year: 2024,
                  },
                  {
                    name: "Lift Maintenance & Repairs",
                    amount: 145.14,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Lift Telephone",
                    amount: 0.82,
                    category: "Utilities",
                    year: 2024,
                  },
                  {
                    name: "Lightning Protection System Maintenance",
                    amount: 1.17,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Mechanical & Electrical Plant Maintenance",
                    amount: 653.88,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
                    amount: 0,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Play Area Maintenance and Inspections",
                    amount: 17.89,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Refuse Removal Costs",
                    amount: 6,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Community Events",
                    amount: 20.49,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Storm Water Outlet",
                    amount: 52.92,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Television System Rental & Maintenance",
                    amount: 15.09,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Travel Plan Costs",
                    amount: 2.16,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Level 1 Maintenance",
                    amount: 0,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Level 27 Maintenance",
                    amount: 59.49,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Level 56 Maintenance",
                    amount: 0,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Level 75 Maintenance",
                    amount: 0,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Buildings (incl. Communal Contents, Terrorism, Liability)",
                    amount: 1089.82,
                    category: "Insurance",
                    year: 2024,
                  },
                  {
                    name: "Engineering",
                    amount: 47.31,
                    category: "Insurance",
                    year: 2024,
                  },
                  {
                    name: "Building Safety Act Costs",
                    amount: 12.44,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Golden Thread Documentation",
                    amount: 7.2,
                    category: "Other",
                    year: 2024,
                  },
                  {
                    name: "Safety Report",
                    amount: 7.2,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Safety Report Case",
                    amount: 52.11,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Fire Fightning Equipment Check",
                    amount: 2.81,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Apartment Door Inspection",
                    amount: 32.13,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Digital Tracking Inspection",
                    amount: 0.28,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Audit Fee",
                    amount: 6.21,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Health and Safety Statutory Inspections",
                    amount: 12.03,
                    category: "Maintenance",
                    year: 2024,
                  },
                  {
                    name: "Building Safety Act Fee",
                    amount: 42.65,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Management Fee",
                    amount: 469.79,
                    category: "Management",
                    year: 2024,
                  },
                  {
                    name: "Reserves",
                    amount: 132.99,
                    category: "Other",
                    year: 2024,
                  },
                ],
                totalAmount: 6046.82,
                currency: "GBP",
                documentType: "ServiceChargeStatement",
                metadata: {
                  itemCount: 57,
                  categories: [
                    "Management",
                    "Other",
                    "Utilities",
                    "Maintenance",
                    "Cleaning",
                    "Repairs",
                    "Gardening",
                    "Insurance",
                  ],
                  processingTime: 33526,
                },
              },
            },
            datetime: "2026-01-24T15:47:31.370Z",
            interactionId:
              "v1_ChdqLWwwYWUySkdJNkZ2ZElQOXNQV3FRZxIXai1sMGFlMkpHSTZGdmRJUDlzUFdxUWc",
          });
          resolve();
        }, 3000);
      });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processing",
            data: {
              message: "Tools invocation completed, finalizing next steps...",
            },
            datetime: "2026-01-24T15:47:44.631Z",
            interactionId:
              "v1_ChdqLWwwYWUySkdJNkZ2ZElQOXNQV3FRZxIXbi1sMGFiR01KSnYwdmRJUGotT255UWc",
          });
          resolve();
        }, 3000);
      });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processing",
            data: {
              message: "Orchestration completed successfully, finalizing...",
            },
            interactionId:
              "v1_ChdqLWwwYWUySkdJNkZ2ZElQOXNQV3FRZxIXdGVsMGFhNjFMdlBOdmRJUHc5S3BrQVk",
            datetime: "2026-01-24T15:48:06.981Z",
          });
          resolve();
        }, 3000);
      });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          response?.sendChunk({
            status: "processed",
            data: {
              phase: 2,
              message:
                "I have successfully extracted 57 line items from the Service Charge Statement. Please review the data for accuracy.",
              action: "render_ui",
              requiresUserApproval: true,
              nextInteractionGoal:
                "Confirm the accuracy of the parsed line items to proceed with the audit planning and risk assessment.",
              uiComponent: {
                type: "parsed_data_review",
                data: {
                  documentType: "ServiceChargeStatement",
                  currency: "GBP",
                  totalAmount: 6046.82,
                  lineItems: [
                    {
                      amount: 1310.18,
                      category: "Management",
                      name: "Wages incl. N.I",
                      year: 2024,
                    },
                    {
                      amount: 16.29,
                      category: "Management",
                      name: "Office Costs (incl. IT)",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Other",
                      name: "Office / Concierge Space Service Charge Contribution",
                      year: 2024,
                    },
                    {
                      amount: 17.2,
                      category: "Other",
                      name: "Training",
                      year: 2024,
                    },
                    {
                      amount: 15.92,
                      category: "Other",
                      name: "Uniforms",
                      year: 2024,
                    },
                    {
                      amount: 40.81,
                      category: "Management",
                      name: "Introductory Fee",
                      year: 2024,
                    },
                    {
                      amount: 998.84,
                      category: "Utilities",
                      name: "Electricity",
                      year: 2024,
                    },
                    {
                      amount: 3,
                      category: "Utilities",
                      name: "Telephone & Internet",
                      year: 2024,
                    },
                    {
                      amount: 4.97,
                      category: "Utilities",
                      name: "Water (Common Areas)",
                      year: 2024,
                    },
                    {
                      amount: 46.95,
                      category: "Maintenance",
                      name: "BMU Maintenance and Testing",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Maintenance",
                      name: "Car park costs contribution",
                      year: 2024,
                    },
                    {
                      amount: 15.68,
                      category: "Maintenance",
                      name: "CCTV & Access Control Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 13.12,
                      category: "Cleaning",
                      name: "Cleaning: Materials and Light Bulbs",
                      year: 2024,
                    },
                    {
                      amount: 206.02,
                      category: "Cleaning",
                      name: "Cleaning: Windows & Façade",
                      year: 2024,
                    },
                    {
                      amount: 13.28,
                      category: "Cleaning",
                      name: "Communal Floor Cleaning",
                      year: 2024,
                    },
                    {
                      amount: 80.07,
                      category: "Maintenance",
                      name: "Communal Heating System Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 18.71,
                      category: "Maintenance",
                      name: "Door Entry System Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 18.63,
                      category: "Maintenance",
                      name: "Drainage Contract & Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 2.4,
                      category: "Other",
                      name: "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
                      year: 2024,
                    },
                    {
                      amount: 1.92,
                      category: "Maintenance",
                      name: "Pest control costs",
                      year: 2024,
                    },
                    {
                      amount: 144.84,
                      category: "Maintenance",
                      name: "Façade sliding doors",
                      year: 2024,
                    },
                    {
                      amount: 72.42,
                      category: "Maintenance",
                      name: "Façade MaintenanceContract",
                      year: 2024,
                    },
                    {
                      amount: 37.69,
                      category: "Maintenance",
                      name: "Fire & Smoke Systems Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 12,
                      category: "Repairs",
                      name: "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
                      year: 2024,
                    },
                    {
                      amount: 24.14,
                      category: "Repairs",
                      name: "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
                      year: 2024,
                    },
                    {
                      amount: 27.32,
                      category: "Repairs",
                      name: "General Repairs & Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Other",
                      name: "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
                      year: 2024,
                    },
                    {
                      amount: 14.4,
                      category: "Gardening",
                      name: "Landscape Maintenance - Estate",
                      year: 2024,
                    },
                    {
                      amount: 145.14,
                      category: "Maintenance",
                      name: "Lift Maintenance & Repairs",
                      year: 2024,
                    },
                    {
                      amount: 0.82,
                      category: "Utilities",
                      name: "Lift Telephone",
                      year: 2024,
                    },
                    {
                      amount: 1.17,
                      category: "Maintenance",
                      name: "Lightning Protection System Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 653.88,
                      category: "Maintenance",
                      name: "Mechanical & Electrical Plant Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Maintenance",
                      name: "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
                      year: 2024,
                    },
                    {
                      amount: 17.89,
                      category: "Maintenance",
                      name: "Play Area Maintenance and Inspections",
                      year: 2024,
                    },
                    {
                      amount: 6,
                      category: "Other",
                      name: "Refuse Removal Costs",
                      year: 2024,
                    },
                    {
                      amount: 20.49,
                      category: "Other",
                      name: "Community Events",
                      year: 2024,
                    },
                    {
                      amount: 52.92,
                      category: "Maintenance",
                      name: "Storm Water Outlet",
                      year: 2024,
                    },
                    {
                      amount: 15.09,
                      category: "Maintenance",
                      name: "Television System Rental & Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 2.16,
                      category: "Other",
                      name: "Travel Plan Costs",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Maintenance",
                      name: "Level 1 Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 59.49,
                      category: "Maintenance",
                      name: "Level 27 Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Maintenance",
                      name: "Level 56 Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 0,
                      category: "Maintenance",
                      name: "Level 75 Maintenance",
                      year: 2024,
                    },
                    {
                      amount: 1089.82,
                      category: "Insurance",
                      name: "Buildings (incl. Communal Contents, Terrorism, Liability)",
                      year: 2024,
                    },
                    {
                      amount: 47.31,
                      category: "Insurance",
                      name: "Engineering",
                      year: 2024,
                    },
                    {
                      amount: 12.44,
                      category: "Other",
                      name: "Building Safety Act Costs",
                      year: 2024,
                    },
                    {
                      amount: 7.2,
                      category: "Other",
                      name: "Golden Thread Documentation",
                      year: 2024,
                    },
                    {
                      amount: 7.2,
                      category: "Maintenance",
                      name: "Safety Report",
                      year: 2024,
                    },
                    {
                      amount: 52.11,
                      category: "Maintenance",
                      name: "Safety Report Case",
                      year: 2024,
                    },
                    {
                      amount: 2.81,
                      category: "Maintenance",
                      name: "Fire Fightning Equipment Check",
                      year: 2024,
                    },
                    {
                      amount: 32.13,
                      category: "Maintenance",
                      name: "Apartment Door Inspection",
                      year: 2024,
                    },
                    {
                      amount: 0.28,
                      category: "Maintenance",
                      name: "Digital Tracking Inspection",
                      year: 2024,
                    },
                    {
                      amount: 6.21,
                      category: "Management",
                      name: "Audit Fee",
                      year: 2024,
                    },
                    {
                      amount: 12.03,
                      category: "Maintenance",
                      name: "Health and Safety Statutory Inspections",
                      year: 2024,
                    },
                    {
                      amount: 42.65,
                      category: "Management",
                      name: "Building Safety Act Fee",
                      year: 2024,
                    },
                    {
                      amount: 469.79,
                      category: "Management",
                      name: "Management Fee",
                      year: 2024,
                    },
                    {
                      amount: 132.99,
                      category: "Other",
                      name: "Reserves",
                      year: 2024,
                    },
                  ],
                },
              },
            },
            datetime: "2026-01-24T15:48:06.983Z",
            interactionId:
              "v1_ChdqLWwwYWUySkdJNkZ2ZElQOXNQV3FRZxIXdGVsMGFhNjFMdlBOdmRJUHc5S3BrQVk",
          });
          resolve();
        }, 3000);
      });
    }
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
