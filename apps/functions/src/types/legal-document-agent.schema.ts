import z from "zod";

export const LegalDocumentAgentOutputSchema = z.object({
  fileName: z.string().describe("Name of the generated legal document file"),
  fileContent: z
    .string()
    .describe(
      "Content of the generated legal document file with markdown formatting. Include clear section breaks and proper spacing for readability. "
    ),
});

export type LegalDocumentAgentOutputType = z.infer<
  typeof LegalDocumentAgentOutputSchema
>;
