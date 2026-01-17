import { BaseAgent } from "./base-agent";
import { AgentContext } from "../types/internal.types";
import { logger } from "firebase-functions";
// import { GeminiInteractionService } from "../config/gemini-service";
import { AgentEventType, AuditStreamUpdate } from "@repo/shared-types";
// import { DocumentParserAgent } from "./document-parser";

export interface OrchestratorInput {
  files?: Array<{
    content: string;
    mimeType: string;
    filename: string;
  }>;
  uploadType?: "initial" | "resume";
  interactionId?: string;
}

/**
 * Orchestrator Agent
 *
 * Coordinates multi-agent workflow for document audit.
 * Routes to appropriate agents based on workflow phase.
 */
export class OrchestratorAgent extends BaseAgent<OrchestratorInput, any> {
  readonly name = "Orchestrator";

  // private readonly documentParser: DocumentParserAgent;

  constructor() {
    super({
      timeout: 540000, // 9 minutes
      maxRetries: 1,
      priority: "high",
    });

    // this.documentParser = new DocumentParserAgent();
  }

  protected async executeCore(
    input: OrchestratorInput,
    context: AgentContext
  ): Promise<any> {
    throw new Error("Use orchestrate() method instead");
  }

  /**
   * Main orchestration method with streaming support
   */
  async *orchestrate(
    input: OrchestratorInput,
    context: AgentContext
  ): AsyncGenerator<AuditStreamUpdate> {
    logger.info("[Orchestrator] Starting audit workflow", {
      sessionId: context.sessionId,
      interactionId: context.interactionId,
      uploadType: input.uploadType,
      hasFiles: !!input.files,
      fileCount: input.files?.length || 0,
    });

    // Step 0: Initialize or Resume Gemini Interaction
    try {
      if (input.uploadType === "initial" || !context.interactionId) {
        // Start new interaction
        // const initialInteraction =
        //   await GeminiInteractionService.createInteraction({
        //     thinkingLevel: "minimal",
        //     systemInstruction: "You are an expert service charge auditor.",
        //     model: "models/gemini-3-flash-preview",
        //   });

        const initialInteraction = {
          id: "v1_ChYyYUpyYWRxbktjRGs3TThQMjliTE1REhYyYUpyYWRxbktjRGs3TThQMjliTE1R",
        };

        const interactionId = initialInteraction.id;
        context.interactionId = interactionId;

        yield {
          type: AgentEventType.SessionStarted,
          agent: "Orchestrator",
          message: "Gemini Interaction started",
          data: { interactionId },
          timestamp: new Date().toISOString(),
        };
      } else {
        // Resume interaction
        yield {
          type: AgentEventType.Progress,
          agent: "Orchestrator",
          message: `Resuming interaction ${context.interactionId}...`,
          timestamp: new Date().toISOString(),
        };
      }
    } catch (error) {
      logger.error("[Orchestrator] Failed to initialize interaction", error);
      yield {
        type: AgentEventType.Error,
        agent: "Orchestrator",
        message: "Failed to initialize Gemini session",
        timestamp: new Date().toISOString(),
      };
      return;
    }

    // Phase 1: Document Parsing
    if (!input.files || input.files.length === 0) {
      yield {
        type: AgentEventType.Error,
        agent: "Orchestrator",
        message: "No files provided. Please upload service charge documents.",
        timestamp: new Date().toISOString(),
      };
      return;
    }

    yield {
      type: AgentEventType.Start,
      agent: "DocumentParser",
      message: `Extracting line items from uploaded documents...`,
      data: {
          fileName: input.files[0].filename,
          fileSize: input.files[0].content.length,
      },
      timestamp: new Date().toISOString(),
    };

    await new Promise((resolve) => setTimeout(resolve, 10000)); // Simulate processing delay

    yield {
      type: AgentEventType.Complete,
      agent: "DocumentParser",
      message: "Extracted 57 line items from management fee sample.pdf",
      data: {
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
      timestamp: "2026-01-15T22:55:56.489Z",
    };

    yield {
      type: AgentEventType.SessionPending,
      agent: "Orchestrator",
      message: "Document parsing complete. Ready for standards analysis.",
      timestamp: new Date().toISOString(),
    };

    // try {
    //   const parserResult = await this.documentParser.execute(
    //     { files: input.files },
    //     context
    //   );

    //   if (!parserResult.success || !parserResult.data) {
    //     yield {
    //       type: AgentEventType.Error,
    //       agent: "DocumentParser",
    //       message: parserResult.error || "Failed to parse document",
    //       timestamp: new Date().toISOString(),
    //     };
    //     return;
    //   }

    //   yield {
    //     type: AgentEventType.Complete,
    //     agent: "DocumentParser",
    //     message: `Extracted ${parserResult.data.metadata.itemCount} line items from ${input.files[0].filename}`,
    //     data: parserResult.data,
    //     timestamp: new Date().toISOString(),
    //   };

    //   // TODO: Phase 2 - Standards Agent (next implementation)
    //   // yield {
    //   //   type: AgentEventType.Progress,
    //   //   agent: "Orchestrator",
    //   //   message: "Document parsing complete. Ready for standards analysis.",
    //   //   data: {
    //   //     phase: "parsing_complete",
    //   //     parsedData: parserResult.data,
    //   //   },
    //   //   timestamp: new Date().toISOString(),
    //   // };
    // } catch (error) {
    //   logger.error("[Orchestrator] Workflow error", {
    //     sessionId: context.sessionId,
    //     error: error instanceof Error ? error.message : "Unknown error",
    //   });

    //   yield {
    //     type: AgentEventType.Error,
    //     agent: "Orchestrator",
    //     message: error instanceof Error ? error.message : "Workflow failed",
    //     timestamp: new Date().toISOString(),
    //   };
    // }

    yield {
      type: AgentEventType.Start,
      agent: "StandardsAgent",
      message: "Analyzing parsed data",
      timestamp: new Date().toISOString(),
    };

    await new Promise((resolve) => setTimeout(resolve, 5000)); // Simulate processing delay

    yield {
      type: AgentEventType.SessionPending,
      agent: "StandardsAgent",
      message: "Standards analysis pending, requires further review.",
      data: {
        issuesFound: 12,
        totalLineItems: 57,
        flaggedItems: [
          {
            name: "Management Fee",
            amount: 469.79,
            category: "Management",
            year: 2024,
            issue: "Above industry standard rate",
          },
        ],
      },
      timestamp: new Date().toISOString(),
    };
  }
}
