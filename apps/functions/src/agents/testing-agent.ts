import z from "zod";
import fs from "node:fs";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { TestingAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { TestingAgentOutputSchema } from "../types/testing-agent.schema";

export const executeTestingAgent = async (
  input: z.infer<typeof TestingAgentDtoSchema>,
) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const userPrompt = `
<context>
Service Charge Claim Being Tested:
${JSON.stringify(input.flaggedItem, null, 2)}

Uploaded Documentary Evidence - Cumulative All Rounds:
${JSON.stringify(input.uploadedEvidence, null, 2)}

Required Evidence Specifications from Standards Agent:
${JSON.stringify(input.standardAgentOutput, null, 2)}

Testing Round: ${input.uploadedEvidence.length}
Audit Period: ${input.flaggedItem.year}
</context>

<testing_objective>
Perform substantive audit tests based on AVAILABLE evidence.

Your task:
1. Determine if you have MINIMUM REQUIRED evidence to conclude PASS or FAIL
2. If YES: Perform comprehensive cross-document reconciliation and return PASS or FAIL
3. If NO: Perform partial tests on available evidence and return INCONCLUSIVE plus specify missing evidence

Apply ISA UK 500 evidence evaluation and ISA UK 315 audit assertions.
</testing_objective>

<evidence_analysis>
Step 1: Count evidence types in uploadedEvidence array
Step 2: Identify category-specific minimum requirements from your system instruction
Step 3: Determine testing depth - 1 type basic validation only returns INCONCLUSIVE, 2 types cross-check possible may be INCONCLUSIVE or conclusive depending on category, 3 or more types full testing possible can conclude PASS or FAIL
Step 4: Execute appropriate tests based on available evidence
Step 5: Identify missing evidence if insufficient
Step 6: Calculate confidence based on evidence quality
Step 7: Determine test result and recommendation
</evidence_analysis>

<task>
Execute substantive audit testing NOW.

Analyze the ${input.uploadedEvidence.length} evidence type(s) provided:
${input.uploadedEvidence.map((e, i) => `${i + 1}. ${e.evidenceType} with ${e.lineItems.length} items`).join("\n")}

Perform systematic analysis:
1. What evidence is present? List evidence types from uploadedEvidence
2. What is the minimum required for this category? Check category-specific requirements
3. Can I conclude with current evidence? Compare available versus minimum
4. If YES: Perform full cross-document reconciliation
5. If NO: Document partial findings plus specify missing evidence
6. Calculate discrepancy if determinable from available evidence
7. Assess fraud risk indicators
8. Determine test result PASS or FAIL or INCONCLUSIVE
9. Formulate plain English conclusion and recommendation

Focus on MATERIAL findings with discrepancies greater than 2 percent of claimed amount.
</task>

<final_instruction>
Critical Rules:
If evidence count less than minimum required: Return testResult INCONCLUSIVE
If evidence count greater than or equal to minimum required: Perform full testing and return PASS or FAIL
COMPLETENESS assertion requires checking ALL evidence sources for consistency
Missing evidence for claimed items such as 3rd employee absent in ALL sources equals FAIL when minimum evidence met
Bank statements plus HMRC records equal highest reliability evidence per ISA 500
Always quantify financial impact in plain English for leaseholders
Cite specific ISA or RICS standards supporting your conclusions
Set canConclude false if returning INCONCLUSIVE
Populate missingEvidence array with specific document types needed
</final_instruction>
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userPrompt,
    config: {
      systemInstruction: fs.readFileSync(
        "src/agents/prompts/testing-agent.md",
        "utf-8",
      ),
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      // Structured output enforcement
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(TestingAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  const result = TestingAgentOutputSchema.parse(JSON.parse(response.text));
  console.log("Testing Agent Result:", result);
  return result;
};
