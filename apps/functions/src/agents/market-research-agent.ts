import { z } from "zod";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import fs from "node:fs";
import { getConfig } from "../config/environment";
// import { MarketResearchOutputSchema } from "../types/market-research.schema";
import { MarketResearchDtoSchema } from "../types/router-response.schema";
import { MarketResearchOutputSchema } from "../types/market-research.schema";

// Load static benchmark data
const BENCHMARKS = JSON.parse(
  fs.readFileSync("src/mocks/uk-market-benchmarks.json", "utf-8"),
);

export const conductMarketResearch = async (
  input: z.infer<typeof MarketResearchDtoSchema>,
) => {
  const userPrompt = `
<context>
You have been provided with the complete UK market benchmark dataset (loaded from local file).

BENCHMARK DATA AVAILABLE:
${JSON.stringify(BENCHMARKS, null, 2)}

ITEMS TO BENCHMARK:
${JSON.stringify(input.itemsToBenchmark, null, 2)}

PROPERTY CONTEXT:
- Total Units: ${input.propertyDetails.unitCount}
- Location: ${input.propertyDetails.location}
- Postcode: ${input.propertyDetails.postcode}
- Audit Year: ${input.auditYear}
</context>

<task>
For EACH item in itemsToBenchmark, perform market comparison:

1. **Normalization Step**: 
   - Check the \`isPerUnitShare\` flag.
   - Calculate \`totalEstateCost\`: If \`isPerUnitShare\` is true, use \`claimedAmount * propertyDetails.unitCount\`. Else \`claimedAmount\`.
   - Calculate \`perUnitCost\`: If \`isPerUnitShare\` is true, use \`claimedAmount\`. Else \`claimedAmount / propertyDetails.unitCount\`.

2. **Benchmark Selection & Comparison**:
   - Identify the item's category and role (if employment-related).
   - Look up the corresponding benchmark in the provided BENCHMARK DATA.
   - **Crucial**: Check the benchmark's unit (e.g., "per unit annually", "annual salary").
   - If benchmark is an annual salary (Employment): Compare \`totalEstateCost\` vs \`marketMedian\`.
   - If benchmark is per-unit (e.g. Insurance, Utilities, Grounds Maint.): Compare \`perUnitCost\` vs \`marketMedian\`.
   - If benchmark is hourly: Attempt to estimate annual cost or note as "HOURLY_RATE_ONLY".

3. Calculate variance: (RelevantCost - marketMedian) / marketMedian × 100
4. Determine market opinion based on variance:
   - Within range (min to max): "WITHIN_MARKET"
   - 0-15% above max: "ABOVE_MARKET"
   - >15% above max: "SIGNIFICANTLY_ABOVE_MARKET"
   - Below min: "BELOW_MARKET"
5. Provide contextual reasoning citing the data source

SPECIAL CASES:
- For employment items: Match role name to benchmarks.employment.roles
- For allocated head office staff: Note that benchmark is for FULL salary, user should compare allocation percentage
- If no exact match found: Use closest comparable benchmark and note the approximation
- For Employer NI: Validate against 13.8% statutory rate
</task>

<critical_instructions>
1. ALWAYS cite the exact dataSource from the benchmark dataset
2. Calculate variance percentage to 2 decimal places
3. For items that FAILED testing (testResult: "FAIL"), emphasize the dual issue: "not only unsupported by evidence, but also X% above market"
4. For items that PASSED testing, still flag if above market: "procedurally correct but expensive vs market"
5. Use the confidence level from the dataset (HIGH/MEDIUM/LOW)
6. If no benchmark exists, return marketOpinion: "NO_BENCHMARK_AVAILABLE"
</critical_instructions>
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
        "src/agents/prompts/market-research-agent.md",
        "utf-8",
      ),

      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(MarketResearchOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No output from Market Research Agent");
  }

  const result = MarketResearchOutputSchema.parse(JSON.parse(response.text));

  return result;
};
