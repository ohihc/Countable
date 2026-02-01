import z from "zod";

export const ReportAgentOutputSchema = z.object({
  // ===== EXECUTIVE SUMMARY (Flattened) =====
  overallSummary: z.string().describe("Concise executive summary of the audit"),
  overallOpinion: z.enum([
    "charges_justified",
    "overcharges_identified",
    "insufficient_evidence",
    "mixed_results",
  ]),
  totalClaimedAmount: z.number(),
  totalEvidencedAmount: z.number().optional(),
  totalDiscrepancy: z.number(),
  discrepancyPercentage: z.number(),
  potentialSavings: z.number(),
  confidenceLevel: z.number().min(0).max(100),
  keyFindings: z.array(z.string()).max(5).describe("Top 5 critical findings"),
  recommendedAction: z.enum([
    "accept_charges",
    "challenge_specific_items",
    "request_additional_evidence",
    "escalate_to_tribunal",
  ]),

  // ===== DETAILED FINDINGS (Flattened) =====
  itemsInvestigated: z.array(
    z.object({
      itemName: z.string(),
      category: z.string(),
      claimedAmount: z.number(),

      // Testing Results
      testResult: z.enum(["pass", "fail", "inconclusive"]),
      evidencedAmount: z.number().optional(),
      discrepancy: z.number().optional(),
      confidence: z.number(),

      // Market Analysis
      marketMedian: z.number().optional(),
      marketOpinion: z.string().optional(),
      varianceVsMarket: z.number().optional(),

      // Evidence Quality
      evidenceReceived: z.array(z.string()),
      missingEvidence: z.array(z.string()),
      evidenceQuality: z.enum(["high", "medium", "low"]),

      // Red Flags (Simplified to string array)
      redFlags: z
        .array(z.string())
        .describe(
          "List of red flags with severity formatted as 'High: Description'",
        ),

      // Detailed Findings
      findings: z.string().describe("Plain English summary of issues"),
      isaReferences: z.array(z.string()),
      ricsCodeViolations: z.array(z.string()).optional(),

      // Recommendation
      itemRecommendation: z.enum([
        "accept",
        "challenge",
        "request_more_evidence",
      ]),
      actionRequired: z.string().optional(),
    }),
  ),

  // ===== UNTESTED ITEMS =====
  itemsNotTested: z.array(
    z.object({
      itemName: z.string(),
      category: z.string(),
      amount: z.number(),
      reason: z.string(),
      marketComparison: z.string().optional(),
    }),
  ),

  // ===== MARKET CONTEXT (Flattened) =====
  marketComparisonsSummary: z
    .string()
    .describe("Summary of how claimed charges compare to market benchmarks"),
  marketOverallPosition: z.enum([
    "competitive",
    "reasonable",
    "expensive",
    "severely_overpriced",
  ]),
  marketTotalVariance: z.number(),
  marketItemsAboveMarket: z.number(),
  marketItemsWithinMarket: z.number(),
  marketItemsBelowMarket: z.number(),
  marketKeyComparisons: z.array(z.string()).max(3),

  // ===== AUDIT METHODOLOGY (Flattened) =====
  methodologyStandards: z.array(z.string()),
  materialityThreshold: z.number(),
  samplingApproach: z.string(),
  evidenceHierarchy: z.string(),

  // ===== ACTION PLAN (Simplified) =====
  actionPlanSteps: z.array(
    z.object({
      priority: z.enum(["high", "medium", "low"]),
      action: z.string(),
      timeline: z.string(),
    }),
  ),

  escalationGuidance: z.string().optional(),

  // ===== APPENDICES (Simplified) =====
  glossary: z.array(
    z.object({
      term: z.string(),
      definition: z.string(),
    }),
  ),

  references: z
    .array(z.string())
    .describe("List of ISA and RICS standards referenced"),

  // ===== METADATA (Flattened) =====
  reportGeneratedDate: z.string(),
  auditPeriodStart: z.string(),
  auditPeriodEnd: z.string(),
  propertyAddress: z.string(),
});
