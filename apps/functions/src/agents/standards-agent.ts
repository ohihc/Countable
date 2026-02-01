import z from "zod";
import fs from "node:fs";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { StandardsAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { StandardsAgentOutputSchema } from "../types/standards-agent.schema";

export const executeStandardsAgent = async (
  input: z.infer<typeof StandardsAgentDtoSchema>,
) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const userPrompt = `
<context>
Overall Materiality Threshold: ${input.materialityThresholdPercentage}
Materiality: ${input.materiality}

Flagged Item Details:
- Name: ${input.flaggedItem.name}
- Amount: £${input.flaggedItem.amount}
- Category: ${input.flaggedItem.category}

Uploaded Detailed Listing:
${JSON.stringify(input.uploadedListing, null, 2)}
</context>

<task>
Analyze the detailed listing above and:

1. Determine appropriate sample size using ISA 530 principles
2. Select specific samples (include item IDs/names from the listing)
3. For each sampled item, specify exact audit evidence requirements per ISA 500
4. Identify calculations to verify (e.g., NI = 13.8% of gross salary)
5. Flag any red flags or compliance issues to check
6. Generate consolidated document request list
</task>

<final_instruction>
Be specific about which items from the listing are selected for testing and exactly what documents/evidence are needed for each sample. Apply risk-based sampling - higher risk items require larger sample sizes and more corroborating evidence.
</final_instruction>
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userPrompt,
    config: {
      systemInstruction: fs.readFileSync(
        "src/agents/prompts/standards-agent.md",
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
