import z from "zod";
import fs from "node:fs";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { DocumentAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { LegalDocumentAgentOutputSchema } from "../types/legal-document-agent.schema";

export const executeLegalDocumentAgent = async (
  input: z.infer<typeof DocumentAgentDtoSchema>,
) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const userPrompt = `
<context>
Leaseholder Details:
- Name: [Put a placeholder here]
- Property Address: [Put a placeholder here]
- Lease Commencement: [Put a placeholder here]

Managing Agent Details:
- Company Name: [Put a placeholder here]
- Address: [Put a placeholder here]
Service Charge Details:
- Period: ${input.serviceChargeDetails.period}
- Total Charges: ${input.serviceChargeDetails.totalCharges}
- Overall Materiality Threshold: ${input.serviceChargeDetails.materialityThreshold}

Required Detailed Listings:
${JSON.stringify(input?.detailedListingMetadata || {}, null, 2)}
</context>

<task>
Generate a complete Section 22 Landlord and Tenant Act 1985 inspection request letter requesting the detailed listings specified above.

For each required listing, explain in plain English:
1. What documents/schedules are needed
2. Why they are needed (translate the audit assertions into user-friendly language)
3. What specific information must be included (the required columns)
4. Relevant RICS Code requirements where applicable
</task>

<final_instruction>
Ensure the letter is professional, legally sound, and accessible to a non-lawyer leaseholder while maintaining statutory authority.
</final_instruction>
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userPrompt,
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
      responseJsonSchema: z.toJSONSchema(LegalDocumentAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  return LegalDocumentAgentOutputSchema.parse(JSON.parse(response.text));
};
