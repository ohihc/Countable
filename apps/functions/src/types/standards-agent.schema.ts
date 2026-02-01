import z from "zod";

// Main Standards Agent Output Schema
export const StandardsAgentOutputSchema = z.object({
  demoModeActive: z.boolean().describe("Whether demo mode is active"),
  productionScalingNote: z
    .string()
    .describe("Explanation of full ISA 530 implementation for production"),
  listingAnalysis: z.object({
    totalItems: z.number().describe("Total number of items in the listing"),
    totalValue: z.number().describe("Total value of all items"),
    highestValueItem: z.string().describe("Name of the highest value item"),
    identifiedRisks: z.array(z.string()).describe("List of identified risks"),
  }),
  selectedSample: z.object({
    itemName: z.string().describe("Name of the selected item"),
    description: z.string().describe("Description of the selected item"),
    amount: z.number().describe("Amount of the selected item"),
    percentageOfTotal: z
      .number()
      .describe("Percentage of total value this item represents"),
    selectionRationale: z
      .string()
      .describe("Rationale for why this item was selected"),
    requiredEvidence: z.array(
      z.object({
        evidenceName: z
          .string()
          .describe("Specific name of the document or evidence"),
        evidenceType: z
          .enum([
            "INSPECTION",
            "EXTERNAL_CONFIRMATION",
            "RECALCULATION",
            "ANALYTICAL_PROCEDURES",
          ])
          .describe("Type of audit evidence per ISA 500"),
        specificRequirement: z
          .string()
          .describe("Exact description of what is needed"),
        reliabilityLevel: z
          .enum(["high", "medium", "low"])
          .describe("Reliability level of this evidence"),
        obtainFrom: z.string().describe("Source to obtain this evidence from"),
        purpose: z.string().describe("What assertion this evidence tests"),
      }),
    ),
  }),
  complianceChecks: z.array(
    z.object({
      requirement: z.string().describe("RICS or statutory requirement"),
      testProcedure: z.string().describe("Procedure to verify compliance"),
      consequence: z.string().describe("Consequence if non-compliant"),
    }),
  ),
});

export type StandardsAgentOutputType = z.infer<
  typeof StandardsAgentOutputSchema
>;
