import { z } from "zod";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import fs from "node:fs";
import { PlanningAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { PlanningAgentOutputSchema } from "../types/planning-agent.schema";

export const plan = async (input: z.infer<typeof PlanningAgentDtoSchema>) => {
  /**
   * Using 15% of total amount as threshold for testing management fees. - For persenting idea for Hackathon only.
   * The go live, the threshold should be to 5% of management fee.
   *
   * Based on the ICAEW Materiality in the Audit of Financial Statements guideline,
   * a more appropriate materiality level for management fees would be:
   * 5% of the management fee itself.
   * The guidance supports using a lower specific materiality (around 5%)
   * for items that are particularly sensitive to users of the financial statements.
   * Given that leaseholders specifically scrutinise management fees
   * as representing the property manager's profit margin,
   * this category warrants a lower threshold to ensure meaningful anomalies are detected.
   */
  const thresholdPercentage = 0.15;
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
    ...result,
  };
};
