import z from "zod";
export const TestingAgentOutputSchema = z.object({
  testResult: z.enum(["pass", "fail", "inconclusive"]),
  evidencedAmount: z.number(),
  discrepancy: z.number(),
  discrepancyPercentage: z.number(),

  confidence: z.number().min(0).max(100),

  evidenceReceived: z.array(z.string()), // ["employment_contracts", "payroll_records"]
  missingEvidence: z.array(z.string()), // ["bank_statements", "hmrc_records"]

  testsPassed: z.array(z.string()),
  testsFailed: z.array(
    z.object({
      testName: z.string(),
      finding: z.string(),
      impact: z.string(),
      isaReference: z.string(),
    }),
  ),

  partialFindings: z
    .array(
      z.object({
        evidenceType: z.string(),
        finding: z.string(),
      }),
    )
    .optional(), // Results from incomplete evidence rounds

  redFlags: z.array(
    z.object({
      severity: z.enum(["high", "medium", "low"]),
      description: z.string(),
    }),
  ),

  overallConclusion: z.string(),

  testingRound: z.number(), // 1, 2, 3...
  canConclude: z.boolean(), // false if still need evidence

  isaReferences: z.array(z.string()),
});
