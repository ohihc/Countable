import z from "zod";
import { ParsedLineItemSchema } from "./document-parser.schema";
import { DocumentParserDtoSchema } from "./router-response.schema";

export const RequiredListingSchema = z.object({
  listingName: z.string().describe("Name of the required listing/schedule"),
  description: z.string().describe("Description of the listing/schedule"),
  flaggedItemName: z
    .string()
    .describe("Name of the flagged item this listing relates to"),
  flaggedItemCategory: z.string().describe("Category of the flagged item"),
  rationale: z.object({
    isa315Assertion: z
      .array(z.string())
      .describe("List of ISA 315 assertions this listing enables testing"),
    isa500EvidenceLevel: z
      .string()
      .describe(
        "One of: external_documentary, internal_documentary, analytical, representation",
      ),
    ricsCodeReference: z
      .string()
      .describe(
        "RICS Code reference or null (e.g., 'RICS 4.5 - Insurance tender requirements')",
      ),
    professionalJudgment: z
      .string()
      .describe(
        "Explanation of the professional judgment behind this listing requirement",
      ),
  }),
  timeframe: z.object({
    startDate: z.string().describe("Start date of the listing period"),
    endDate: z.string().describe("End date of the listing period"),
  }),
  exampleFormat: z
    .string()
    .describe("Brief example of what the listing might look like"),
  productionScalingNote: z.string().describe("Notes on production scaling"),
});

export const PlanningAgentOutputSchema = z.object({
  requiredListings: z.array(RequiredListingSchema),
  productionScalingNote: z
    .string()
    .describe("exact productionScalingNote from planning agent"),
});

export const ExtendedPlanningAgentOutputSchema =
  PlanningAgentOutputSchema.extend({
    threshold: z.number().describe("Overall materiality threshold used"),
    thresholdPercentage: z
      .number()
      .describe("Materiality threshold percentage used"),
    flaggedItems: z
      .array(
        z.object({
          description: z.string().describe("Description of the line item"),
          amount: z.number().describe("Amount for the line item"),
          category: z.string().describe("Category assigned to the line item"),
        }),
      )
      .describe(
        "Array of flagged items that exceeded the materiality threshold",
      ),
    rationale: z.string().describe("Rationale for flagging the items"),
  });

export type PlanningAgentOutputType = z.infer<typeof PlanningAgentOutputSchema>;

export type ExtendedPlanningAgentOutputType = z.infer<
  typeof ExtendedPlanningAgentOutputSchema
>;
