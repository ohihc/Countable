import { z } from "zod";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import fs from "node:fs";
import { PlanningAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import {
  ExtendedPlanningAgentOutputType,
  PlanningAgentOutputSchema,
} from "../types/planning-agent.schema";

export const plan = async (input: z.infer<typeof PlanningAgentDtoSchema>) => {
  /**
   * DEMO MODE CONFIGURATION
   *
   * Using 21% of total amount as materiality threshold for hackathon demonstration.
   * This ensures only the highest-value items (wages) are flagged, creating a focused,
   * compelling demo narrative without overwhelming the judges with multiple flagged items.
   *
   * PRODUCTION CONFIGURATION:
   * The production system will use ISA (UK) 320 compliant materiality thresholds:
   * - Overall materiality: 1-2% of total service charge
   * - Performance materiality: 60-75% of overall materiality
   * - Specific materiality for management fees: 5% (ICAEW guidance)
   *
   * Rationale for 5% management fee threshold in production:
   * Per ICAEW Materiality in the Audit of Financial Statements guideline,
   * management fees warrant a lower specific materiality threshold because:
   * 1. Leaseholders (primary users) specifically scrutinize this category
   * 2. Represents managing agent's profit margin (higher sensitivity)
   * 3. RICS Code best practice: management fees should not exceed 15% of total charges
   * 4. Smaller variations are significant to user decision-making
   */
  const thresholdPercentage = 0.21;
  const threshold = input.totalAmount * thresholdPercentage;

  const flaggedItems = input.lineItems.filter(
    (item) => item.amount >= threshold,
  );
  // .map((item) => item.description);

  const userPrompt = `
<context>
Overall Materiality Threshold: ${threshold}

Flagged Items (exceeded materiality threshold):
${JSON.stringify(flaggedItems, null, 2)}

Demo Mode: Active (Hackathon Demonstration)
Requirement: Generate ONE comprehensive listing per flagged item
</context>

<task>
Determine the detailed listing or schedule required for each flagged item above.

For each flagged item, identify what single comprehensive breakdown the managing agent must provide to enable audit testing.

IMPORTANT: Generate exactly ONE consolidated listing per flagged item that incorporates all necessary data elements for testing. Do not create multiple separate listings.
</task>

<demo_rationale>
For hackathon clarity, we are generating ONE comprehensive listing per flagged item rather than multiple specialized listings. This approach:
- Creates a focused, understandable demo for judges
- Maintains audit rigor by including all necessary data elements
- Simplifies the document request workflow
- Demonstrates the system's capability without overwhelming complexity

In the productionScalingNote field, explain how production deployment would split this into multiple specialized listings for enhanced audit granularity.
</demo_rationale>

<final_instruction>
Remember to map each required column to its specific ISA 315 audit assertion and cite relevant RICS Code sections where applicable.

Generate exactly ONE listing per flagged item. Ensure each listing is comprehensive enough to enable all necessary substantive tests.

In the productionScalingNote, describe how production would enhance this with multiple specialized listings (e.g., separate schedules for payroll transactions, allocation methodology, contractor analysis, etc.).
</final_instruction>
`;

  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userPrompt,
    config: {
      systemInstruction: fs.readFileSync(
        "src/agents/prompts/planning-agent.md",
        "utf-8",
      ),
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      // Structured output enforcement
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(PlanningAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  const result = PlanningAgentOutputSchema.parse(JSON.parse(response.text));

  return {
    threshold,
    thresholdPercentage,
    flaggedItems,
    rationale: `Management fees are particularly sensitive to leaseholders 
(primary users) who focus on this component as representing the 
managing agent's margin. Per RICS Code best practice, management 
fees should not exceed 15% of total charges, making smaller 
variations significant to user decisions.`,
    ...result,
  } as ExtendedPlanningAgentOutputType;
};
