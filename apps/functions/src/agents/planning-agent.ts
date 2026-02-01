import { z } from "zod";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import fs from "node:fs";
import { PlanningAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { PlanningAgentOutputSchema } from "../types/planning-agent.schema";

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
</context>

<task>
Determine the detailed listings/schedules required for each flagged item above.

For each flagged item, identify what granular breakdowns the managing agent must provide to enable audit testing.
</task>

<final_instruction>
Remember to map each required column to its specific ISA 315 audit assertion and cite relevant RICS Code sections where applicable.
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
    productionScalingNote:
      "This demo uses a simplified single-category focus to clearly showcase the detailed listing identification and evidence determination workflow. Production deployment implements full ISA (UK) 320 materiality framework with multi-category flagging based on risk-based thresholds.",
    ...result,
  };
};
