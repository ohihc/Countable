import { z } from "zod";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import fs from "node:fs";
import { ReportAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { ReportAgentOutputSchema } from "../types/report-agent.schema";

export const generateFinalReport = async (
  input: z.infer<typeof ReportAgentDtoSchema>,
) => {
  const userPrompt = `
<context>
Audit Metadata: ${JSON.stringify(input.auditMetadata, null, 2)}
Original Statement Items: ${JSON.stringify(input.statementItems, null, 2)}
Flagged Items & Materiality: ${JSON.stringify(input.flaggedItems, null, 2)}
Evidence & Requirements: ${JSON.stringify(input.evidenceDocuments, null, 2)}
Substantive Testing Results:
${JSON.stringify(input.testingResults, null, 2)}
Market Research & Benchmarks: ${JSON.stringify(input.marketResearchResults, null, 2)}
</context>
<task>
Synthesize the provided audit data into a comprehensive FINAL AUDIT REPORT for UK leaseholders.
Step 1: Analyze the "testingResults" to form an overall opinion (Overcharges Identified vs Charges Justified vs Inconclusive).
Step 2: Generate an "Executive Summary" that highlights the most critical findings (fail results, high discrepancies, red flags).
Step 3: Compile "Detailed Findings" for every flagged item, integrating evidence analysis, market benchmarks, and specific recommendations.
Step 4: Contextualize the costs using the "Market Research" data to assess value for money.
Step 5: Document the "Audit Methodology", citing specific ISA (UK) and RICS standards applied during the process.
</task>
<final_instruction>
Ensure the tone is professional yet accessible to non-expert leaseholders.
Strictly adhere to the JSON output schema.
Verify that every "fail" conclusion is supported by specific evidence gaps or discrepancies cited in the testing results.
Do not hallucinate findings; rely ONLY on the provided testingResults and marketResearchResults.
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
        "src/agents/prompts/report-agent.md",
        "utf-8",
      ),
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      // Structured output enforcement
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(ReportAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  return ReportAgentOutputSchema.parse(JSON.parse(response.text));
};
