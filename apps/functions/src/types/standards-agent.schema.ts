import z from "zod";

// Main Document Parser Output Schema
export const StandardsAgentOutputSchema = z.object({
  evidenceDeterminations: z.array(
    z.object({
      flaggedItem: z.object({
        name: z.string().describe("Name of the flagged item"),
        description: z.string().describe("Description of the flagged item"),
        amount: z.number().describe("Amount of the flagged item"),
        category: z.string().describe("Category of the flagged item"),
        riskLevel: z.string().describe("high | medium | low"),
      }),
      requiredEvidence: z.array(
        z.object({
          evidenceName: z.string().describe("Name of the required evidence"),
          evidenceType: z
            .string()
            .describe(
              "INSPECTION | EXTERNAL_CONFIRMATION | RECALCULATION | ANALYTICAL_PROCEDURES | INQUIRY",
            ),
          specificRequirement: z
            .string()
            .describe("Specific requirement for this evidence"),
          isaReference: z.string().describe("Relevant ISA (UK) 500 reference"),
          obtainFrom: z
            .string()
            .describe("Source to obtain this evidence from"),
          purpose: z.string().describe("Purpose of this evidence"),
        }),
      ),
      documentRequestList: z
        .array(z.string())
        .describe("List of documents to request"),
      complianceNotes: z.string().describe("Additional compliance notes"),
    }),
  ),
});

export type DocumentParserOutputType = z.infer<
  typeof StandardsAgentOutputSchema
>;
