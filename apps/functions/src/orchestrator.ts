import { getConfig } from "./config/environment";
import { GoogleGenAI, Interactions } from "@google/genai";
import fs from "node:fs";
import { z } from "zod";
import {
  DocumentAgentDtoSchema,
  DocumentParserDtoSchema,
  LearningAgentDtoSchema,
  MarketResearchDtoSchema,
  PlanningAgentDtoSchema,
  RouterResponseSchema,
  StandardsAgentDtoSchema,
  TestingAgentDtoSchema,
  UIRouterResponseSchema,
} from "./types/router-response.schema";
import { DocumentParserAgent } from "./agents/document-parser";
import { DocumentParserOutputSchema } from "./types/document-parser.schema";
import { plan } from "./agents/planning-agent";
import { executeStandardsAgent } from "./agents/standards-agent";
import { executeLegalDocumentAgent } from "./agents/legal-document-agent";

type OrchestrateDto = {
  payload?: {
    interactionId?: string;
    files?: File[];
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

  yield {
    status: "processing",
    data: {
      message: "Determining next agent to invoke...",
    },
    datetime: new Date().toISOString(),
    interactionId: interactionId || null,
  };

  let userInput = `Please determine the next agent to invoke based on the current workflow state.`;
  if (payload && payload.files && payload.files.length > 0) {
    userInput = `A new document has been uploaded for processing. Please determine the next agent to invoke based on the current workflow state and the new document provided. File name: ${payload.files[0].name}, file type: ${payload.files[0].type}.`;
  }

  if (payload && payload.nextInteractionGoal) {
    userInput = `User confirmed to proceed with the following goal: ${payload.nextInteractionGoal}. ${userInput}`;
  }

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
          "Check items against thresholds, calcuated according to ICAEW audit standards, and determine if `testsNeeded`",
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
        name: "LearningAgent",
        description:
          "Generates the final audit report based on all collected data and analysis",
        parameters: z.toJSONSchema(LearningAgentDtoSchema),
      },
    ],
  });

  if (!routerInteraction.outputs) {
    throw new Error("No outputs from router interaction");
  }

  let lastInteractionId = routerInteraction.id;

  for (const output of routerInteraction.outputs) {
    if (output.type === "function_call") {
      yield {
        status: "processing",
        data: {
          message: `Invoking tool: ${output.name}...`,
          arguments: output.arguments,
        },
        datetime: new Date().toISOString(),
        interactionId: lastInteractionId,
      };

      let agentResult;

      if (output.name === "DocumentParser") {
        agentResult = await new Promise(async (resolve) => {
          setTimeout(async () => {
            resolve(
              DocumentParserAgent.getExampleOutput(
                output.arguments.fileName as string,
              ),
            );
          }, 3000);
        });
      }

      if (output.name === "PlanningAgent") {
        agentResult = await plan(
          output.arguments as z.infer<typeof PlanningAgentDtoSchema>,
        );
      }

      if (output.name === "DocumentAgent") {
        // const docAgentInput = output.arguments as unknown as z.infer<
        //   typeof DocumentAgentDtoSchema
        // >;

        // agentResult = {
        //   items: docAgentInput.items.map((item) => ({
        //     documentType: item.documentType,
        //     item: item.item,
        //     requestDocumentContent:
        //       'Based on the provided document data, the item "' +
        //       item.item +
        //       '" falls within the timeframe from ' +
        //       item.timeframe.startDate +
        //       " to " +
        //       item.timeframe.endDate +
        //       ". Key insights include [INSIGHT_PLACEHOLDER].",
        //   })),
        // };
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
        agentResult = {
          testResults: [
            {
              name: "Estate Manager pay slip for June 2024",
              testPerformed: "Verified existence and accuracy of pay slip.",
              pass: true,
              notes:
                "Pay slip matches detailed listing item and shows correct salary and NI contributions.",
            },
          ],
        };
      }

      if (output.name === "MarketResearch") {
        agentResult = {
          inflationRates: 0.025,
          marketTrends: [
            "The property management sector is experiencing a steady growth due to increased demand for rental properties.",
            "Rising interest rates are impacting mortgage affordability, leading to a shift towards long-term rentals.",
          ],
          managementFeesComparison: {
            averageFeePercentage: 0.1,
            ourFeePercentage: 0.08,
            notes:
              "Our management fees are competitive compared to the market average.",
          },
        };
      }

      if (output.name === "LearningAgent") {
        agentResult = {
          finalAuditReport:
            "Based on the comprehensive analysis conducted throughout the audit process, including document parsing, planning, standards assessment, testing, and market research, we have compiled the following findings and recommendations: [FINAL_REPORT_PLACEHOLDER].",
        };
      }

      yield {
        status: "processing",
        data: {
          message: `Tool ${output.name} completed, adding result to interaction...`,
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

  yield {
    status: "processing",
    data: {
      message: `Tools invocation completed, finalizing next steps...`,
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

  yield {
    status: "processing",
    data: {
      message: "Orchestration completed successfully, finalizing...",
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
