import z from "zod";
import fs from "node:fs";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { StandardsAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { StandardsAgentOutputSchema } from "../types/standards-agent.schema";

export function buildStandardsAgentUserPrompt(
  input: z.infer<typeof StandardsAgentDtoSchema>,
): string {
  return `
<context>
Total Service Charge: £${input.totalAmount.toLocaleString()}
Materiality Threshold: £${input.materiality.toLocaleString()}
</context>
  
<task>
Analyze the following ${input.flaggedItems.length} flagged service charge item(s) and determine the required audit evidence for each, following ISA (UK) 500 principles and the category-specific requirements in your instructions.

For each item:
1. Assess risk level based on amount, overage, and flag reason
2. Determine all required audit evidence (primary and corroborating)
3. Specify minimum evidence threshold and escalation triggers
4. Compile document request list
</task>

<flagged_items>
${input.flaggedItems
  .map(
    (item, index) => `
Item ${index + 1}:
- Name: ${item.name}
- Description: ${item.description}
- Amount: £${item.amount.toLocaleString()}
- Category: ${item.category}
- Flag Reason: ${item.flagReason}
`,
  )
  .join("\n---\n")}
</flagged_items>

Provide your analysis as structured JSON matching the output_format specification.
`;
}

export const executeStandardsAgent = async (
  input: z.infer<typeof StandardsAgentDtoSchema>,
) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: buildStandardsAgentUserPrompt(input),
    config: {
      systemInstruction: fs.readFileSync(
        "src/agents/prompts/standard-agent.md",
        "utf-8",
      ),
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      // Structured output enforcement
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(StandardsAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  const result = StandardsAgentOutputSchema.parse(JSON.parse(response.text));
  console.log("Standards Agent Result:", result);
  return result;
};
