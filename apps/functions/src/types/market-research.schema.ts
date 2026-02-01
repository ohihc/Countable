import z from "zod";

export const MarketResearchOutputSchema = z.object({
  benchmarks: z.array(
    z.object({
      itemName: z.string(),
      category: z.string(),

      // Amounts
      claimedAmount: z.number(),
      evidencedAmount: z.number().optional(),
      marketMedian: z.number(),
      marketRange: z.object({
        min: z.number(),
        max: z.number(),
      }),

      // Variance analysis
      varianceVsMarket: z.number().describe("claimedAmount - marketMedian"),
      variancePercentage: z
        .number()
        .describe("(varianceVsMarket / marketMedian) × 100"),

      // Data quality
      dataSource: z.string().describe("Citation from benchmark dataset"),
      confidence: z.enum(["high", "medium", "low"]),

      // Opinion
      marketOpinion: z.enum([
        "below_market",
        "within_market",
        "above_market",
        "significantly_above_market",
        "no_benchmark_available",
      ]),
      reasoning: z
        .string()
        .describe("Plain British English explanation with context"),
    }),
  ),

  // Summary
  overallMarketPosition: z.enum([
    "competitive",
    "reasonable",
    "expensive",
    "severely_overpriced",
  ]),
  totalMarketVariance: z.number().describe("Sum of all positive variances"),
  itemsAboveMarket: z.number(),
  itemsBelowMarket: z.number(),
  itemsWithinMarket: z.number(),
});

export type MarketResearchOutputType = z.infer<
  typeof MarketResearchOutputSchema
>;
