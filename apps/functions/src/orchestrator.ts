import { getConfig } from "./config/environment";
import { GoogleGenAI, Interactions } from "@google/genai";
import fs from "node:fs";
import { z } from "zod";
import {
  DocumentAgentDtoSchema,
  DocumentParserDtoSchema,
  ReportAgentDtoSchema,
  MarketResearchDtoSchema,
  PlanningAgentDtoSchema,
  RouterResponseSchema,
  StandardsAgentDtoSchema,
  TestingAgentDtoSchema,
  UIRouterResponseSchema,
} from "./types/router-response.schema";
import { DocumentParserOutputSchema } from "./types/document-parser.schema";
import { plan } from "./agents/planning-agent";
import { executeStandardsAgent } from "./agents/standards-agent";
import { executeLegalDocumentAgent } from "./agents/legal-document-agent";
import { executeTestingAgent } from "./agents/testing-agent";
import { conductMarketResearch } from "./agents/market-research-agent";
import { generateFinalReport } from "./agents/report-agent";
import {
  getExampleDocumentOutput,
  parseDocument,
} from "./agents/document-parser";

type OrchestrateDto = {
  payload?: {
    interactionId?: string;
    files?: Array<{
      content: string; // Base64 encoded
      mimeType: string;
      filename: string;
    }>;
    nextInteractionGoal?: string;
    [key: string]: any;
  };
  agentResponseInput?: any;
};

export const orchestrate = async function* ({
  payload,
  agentResponseInput,
}: OrchestrateDto): AsyncGenerator<any, any, unknown> {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const interactionId = payload?.interactionId;

  const processingMessages = [
    "Analysing the previous steps to determine the next step...",
    "Reviewing progress to decide on the subsequent action...",
    "Evaluating current state to plan the next move...",
    "Assessing the workflow to identify the next required agent...",
  ];

  yield {
    status: "processing",
    data: {
      message:
        processingMessages[
          Math.floor(Math.random() * processingMessages.length)
        ],
    },
    datetime: new Date().toISOString(),
    interactionId: interactionId || null,
  };

  let userInput = `Please determine the next agent to invoke based on the current workflow state.`;
  if (payload && payload.files && payload.files.length > 0) {
    userInput = `A new document '${payload.files[0].filename}' has been uploaded for processing. ${payload.nextInteractionGoal || ""}`;
  } else if (payload && payload.nextInteractionGoal) {
    userInput = `${payload.nextInteractionGoal}`;
  }

  console.log("orchestrate - userInput:", userInput);

  const routerInteraction = await ai.interactions.create({
    model: "gemini-3-flash-preview",
    input: userInput,
    system_instruction: fs.readFileSync(
      "src/agents/prompts/router_phase1.md",
      "utf-8",
    ),
    previous_interaction_id: interactionId,
    generation_config: {
      temperature: 1.0,
      thinking_level: "low",
    },
    tools: [
      {
        type: "function",
        name: "DocumentParser",
        description: "Parses a document to extract relevant information.",
        parameters: z.toJSONSchema(DocumentParserDtoSchema),
      },
      {
        type: "function",
        name: "PlanningAgent",
        description:
          "Check items against thresholds, calculated according to ICAEW audit standards, and determine if `testsNeeded`",
        parameters: z.toJSONSchema(PlanningAgentDtoSchema),
      },
      {
        type: "function",
        name: "DocumentAgent",
        description:
          "Analyzes the parsed document data to extract key insights and relevant information for audit purposes.",
        parameters: z.toJSONSchema(DocumentAgentDtoSchema),
      },
      {
        type: "function",
        name: "StandardsAgent",
        description:
          "Determine ISA 500 audit evidence requirements for the flagged items.",
        parameters: z.toJSONSchema(StandardsAgentDtoSchema),
      },
      {
        type: "function",
        name: "TestingAgent",
        description:
          "Use audit evidence documents to perform tests on the items flagged in the Planning phase.",
        parameters: z.toJSONSchema(TestingAgentDtoSchema),
      },
      {
        type: "function",
        name: "MarketResearch",
        description:
          "Conduct market research to gather additional context or information relevant to the audit process.",
        parameters: z.toJSONSchema(MarketResearchDtoSchema),
      },
      {
        type: "function",
        name: "ReportAgent",
        description:
          "Generates the final audit report based on all collected data and analysis",
        parameters: z.toJSONSchema(ReportAgentDtoSchema),
      },
    ],
  });

  if (!routerInteraction.outputs) {
    throw new Error("No outputs from router interaction");
  }

  let lastInteractionId = routerInteraction.id;

  for (const output of routerInteraction.outputs) {
    if (output.type === "function_call") {
      const engagingMessages = [
        `Engaging with ${output.name} to process the request...`,
        `Calling upon ${output.name} to handle this task...`,
        `Initiating ${output.name} for the next phase...`,
        `Handing over to ${output.name} to proceed...`,
      ];

      yield {
        status: "processing",
        data: {
          message:
            engagingMessages[
              Math.floor(Math.random() * engagingMessages.length)
            ],
          arguments: output.arguments,
        },
        datetime: new Date().toISOString(),
        interactionId: lastInteractionId,
      };

      let agentResult;

      if (output.name === "DocumentParser") {
        // agentResult = await new Promise(async (resolve) => {
        //   setTimeout(async () => {
        //     resolve(
        //       getExampleDocumentOutput(output.arguments.fileName as string),
        //     );
        //   }, 1500);
        // });
        agentResult = await parseDocument({ files: payload?.files || [] });
      }

      if (output.name === "PlanningAgent") {
        agentResult = await plan(
          output.arguments as z.infer<typeof PlanningAgentDtoSchema>,
        );
      }

      if (output.name === "DocumentAgent") {
        agentResult = await executeLegalDocumentAgent(
          output.arguments as z.infer<typeof DocumentAgentDtoSchema>,
        );
      }

      if (output.name === "StandardsAgent") {
        // agentResult = {
        //   sampleSize: 1,
        //   itemsRequireAuditEvidence: [
        //     {
        //       name: "Estate Manager pay slip for June 2024",
        //       requiredEvidence: "Copy of the pay slip",
        //       detailedListingItem: {
        //         name: "Estate Manager",
        //         amount: 61452,
        //         category: "Management & Administration",
        //         year: 2024,
        //         notes: "Base salary: £54,000 | Employer NI (13.8%): £7,452",
        //       },
        //     },
        //   ],
        // };
        agentResult = await executeStandardsAgent(
          output.arguments as z.infer<typeof StandardsAgentDtoSchema>,
        );
      }

      if (output.name === "TestingAgent") {
        agentResult = await executeTestingAgent(
          output.arguments as z.infer<typeof TestingAgentDtoSchema>,
        );
      }

      if (output.name === "MarketResearch") {
        agentResult = await conductMarketResearch(
          output.arguments as z.infer<typeof MarketResearchDtoSchema>,
        );
      }

      if (output.name === "ReportAgent") {
        agentResult = await generateFinalReport(
          output.arguments as z.infer<typeof ReportAgentDtoSchema>,
        );
      }

      const completionMessages = [
        `${output.name} has completed. Analysing the results...`,
        `${output.name} finished. Reviewing the output...`,
        `${output.name} is done. Evaluating the findings...`,
        `Task by ${output.name} complete. Processing results...`,
      ];

      yield {
        status: "processing",
        data: {
          message:
            completionMessages[
              Math.floor(Math.random() * completionMessages.length)
            ],
          agentResult,
        },
        datetime: new Date().toISOString(),
        interactionId: lastInteractionId,
      };

      const agentResponseInteraction = await ai.interactions.create({
        model: "gemini-3-flash-preview",
        previous_interaction_id: lastInteractionId,
        input: [
          {
            type: "function_result",
            name: output.name,
            call_id: output.id,
            result: agentResult,
          },
        ],
        generation_config: {
          temperature: 1.0,
          thinking_level: "low",
        },
      });

      lastInteractionId = agentResponseInteraction.id;
    }
  }

  const summarizingMessages = [
    `All agents have finished their tasks. Summarising next steps...`,
    `All tasks completed. Compiling the path forward...`,
    `Agent activities concluded. Formulating next steps...`,
    `Workflow execution finished. Preparing summary...`,
  ];

  yield {
    status: "processing",
    data: {
      message:
        summarizingMessages[
          Math.floor(Math.random() * summarizingMessages.length)
        ],
    },
    datetime: new Date().toISOString(),
    interactionId: lastInteractionId,
  };

  const uiRouterInteraction = await ai.interactions.create({
    model: "gemini-3-flash-preview",
    input: userInput,
    system_instruction: fs.readFileSync(
      "src/agents/prompts/router_phase2.md",
      "utf-8",
    ),
    previous_interaction_id: lastInteractionId,
    generation_config: {
      temperature: 1.0,
      thinking_level: "high",
    },
    response_format: z.toJSONSchema(UIRouterResponseSchema),
    response_mime_type: "application/json",
  });

  const finalizingMessages = [
    "Processing complete. Finalising...",
    "Wrapping up operations. Finalising...",
    "Execution done. Completing the process...",
    "All steps finished. Finalising output...",
  ];

  yield {
    status: "processing",
    data: {
      message:
        finalizingMessages[
          Math.floor(Math.random() * finalizingMessages.length)
        ],
    },
    interactionId: uiRouterInteraction.id,
    datetime: new Date().toISOString(),
  };

  if (
    !uiRouterInteraction.outputs ||
    uiRouterInteraction.outputs.length === 0
  ) {
    throw new Error("No outputs from UI router interaction");
  }

  const uiRouterOutput = uiRouterInteraction.outputs.find(
    (output) => output.type === "text",
  );

  if (!uiRouterOutput) {
    throw new Error("No text output from UI router interaction");
  }

  const parsedOutput = UIRouterResponseSchema.parse(
    JSON.parse(uiRouterOutput.text as string),
  );

  if (parsedOutput.action === "render_ui") {
    yield {
      status: "processed",
      data: parsedOutput,
      datetime: new Date().toISOString(),
      interactionId: uiRouterInteraction.id,
    };
  } else if (parsedOutput.action === "auto_continue") {
    yield {
      status: "auto_continue",
      data: parsedOutput,
      datetime: new Date().toISOString(),
      interactionId: uiRouterInteraction.id,
    };

    yield* orchestrate({
      payload: {
        interactionId: uiRouterInteraction.id,
        nextInteractionGoal: parsedOutput.nextInteractionGoal,
      },
    });
  }
};

export const getInteraction = async (interactionId: string) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  return await ai.interactions.get(interactionId);
};
