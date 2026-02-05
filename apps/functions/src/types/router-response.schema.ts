import { messaging } from "firebase-admin";
import { file, z } from "zod";
import {
  PlanningAgentOutputSchema,
  RequiredListingSchema,
} from "./planning-agent.schema";
import { DocumentParserOutputSchema } from "./document-parser.schema";
import { StandardsAgentOutputSchema } from "./standards-agent.schema";
import { TestingAgentOutputSchema } from "./testing-agent.schema";
import { MarketResearchOutputSchema } from "./market-research.schema";

// Button types for UI rendering
const ButtonTypeSchema = z.enum([
  "primary_button",
  "secondary_button",
  "tertiary_button",
]);

// Severity levels for alerts
const SeveritySchema = z.enum(["info", "warning", "error", "success"]);

// Workflow phases
const WorkflowPhaseSchema = z.enum([
  "start",
  "after_document_parsing",
  "after_breakdown_verification",
  "after_threshold_definition",
  "after_item_flagging",
  "after_testing",
  "after_market_research",
  "after_learning",
  "waiting_for_documents",
  "complete",
]);

// Next action definition for UI buttons
const NextActionSchema = z.object({
  action: z.string().describe("Unique identifier for the action"),
  label: z.string().describe("Button label text"),
  type: ButtonTypeSchema,
  description: z.string().describe("Tooltip or help text"),
  requiresConfirmation: z
    .boolean()
    .optional()
    .describe("Whether action needs user confirmation"),
});

// Alert or warning message
const AlertSchema = z.object({
  severity: SeveritySchema,
  message: z.string(),
});

// Missing document details
const MissingDocumentSchema = z.object({
  category: z.string(),
  missing: z.string().describe("Description of missing document"),
  reason: z.string().describe("RICS Code reference or justification"),
});

// Compliance result
const ComplianceResultSchema = z.object({
  check: z.string().describe("Name of compliance check"),
  status: z.string().describe('Result status (e.g., "✓ Passed", "✗ Failed")'),
  details: z.string().describe("Additional details about the check"),
});

// Recipient details for legal documents
const RecipientDetailsSchema = z.object({
  name: z.string().optional(),
  address: z.string().optional(),
  email: z.string().optional(),
});

// Early completion savings info
const EarlyCompletionSavingsSchema = z.object({
  timesSaved: z.string().optional(),
  skipedPhases: z.array(z.string()).optional(),
});

// Summary data (flexible for different scenarios)
const SummaryDataSchema = z
  .object({
    itemCount: z.number().optional(),
    totalAmount: z.number().optional(),
    categories: z.array(z.string()).optional(),
    topItems: z.array(z.any()).optional(),
    currency: z.string().optional(),
  })
  .passthrough()
  .describe("Structured data for UI components (charts, tables, cards)");

// Main Router Response Schema
export const RouterResponseSchema = z.object({
  phaseCompleted: WorkflowPhaseSchema.optional().describe(
    "Current workflow phase that was just completed",
  ),
  explanation: z
    .string()
    .describe("Human-readable description of what was just done"),
  nextStepReason: z
    .string()
    .optional()
    .describe(
      "Explanation of why the next step is needed (cite RICS Code sections where applicable)",
    ),
  nextActions: z
    .array(NextActionSchema)
    .describe("Array of action buttons for the UI to render"),
  summaryData: SummaryDataSchema.optional(),
  alertsOrWarnings: z.array(AlertSchema).optional(),

  // Additional fields for specific scenarios
  missingDocuments: z
    .array(MissingDocumentSchema)
    .optional()
    .describe("Documents required to complete audit"),
  letterPreview: z
    .string()
    .optional()
    .describe("Preview of generated legal letter"),
  recipientDetails: RecipientDetailsSchema.optional(),
  complianceResults: z
    .array(ComplianceResultSchema)
    .optional()
    .describe("Results of compliance checks"),
  earlyCompletionSavings: EarlyCompletionSavingsSchema.optional(),
});

export const DocumentParserDtoSchema = z.object({
  fileName: z.string().describe("Name of the uploaded document"),
  fileType: z.string().describe("MIME type of the uploaded document"),
  fileSize: z.number().describe("Size of the uploaded document in bytes"),
});

export const PlanningAgentDtoSchema = z.object({
  documentType: z
    .string()
    .describe("Type of document parsed (e.g., invoice, contract)"),
  totalAmount: z.number().describe("Total amount parsed from the document"),
  currency: z.string().describe("Currency of the amounts parsed"),
  lineItems: z
    .array(
      z.object({
        description: z.string().describe("Description of the line item"),
        amount: z.number().describe("Amount for the line item"),
        category: z.string().describe("Category assigned to the line item"),
      }),
    )
    .describe("Array of parsed line items from the document"),
});

export const StandardsAgentDtoSchema = z.object({
  totalAmount: z.number().describe("Total amount of the service charge"),
  currency: z.string().describe("Currency of the amounts"),
  materiality: z.number().describe("Materiality threshold amount"),
  materialityThresholdPercentage: z
    .number()
    .describe("Materiality threshold as a percentage"),
  uploadedListing: DocumentParserOutputSchema.describe(
    "Parsed detailed listing document uploaded by user",
  ),
  flaggedItem: z
    .object({
      name: z.string().describe("Name of the flagged item"),
      description: z.string().describe("Description of the flagged item"),
      amount: z.number().describe("Amount for the flagged item"),
      category: z.string().describe("Category assigned to the flagged item"),
      flagReason: z.string().describe("Reason why the item was flagged"),
    })
    .describe("Single flagged item to analyze against the uploaded listing"),
});

export const DocumentAgentDtoSchema = z.object({
  requestType: z
    .enum(["detailed_listing", "audit_evidence"])
    .describe("Type of document request"),
  items: z
    .array(
      z.object({
        documentType: z
          .string()
          .describe(
            "Type of document parsed (e.g., detailed listing, invoice, contract)",
          ),
        item: z.string().describe("item description or name"),
        timeframe: z.object({
          startDate: z.string().describe("Start date of the item period"),
          endDate: z.string().describe("End date of the item period"),
        }),
      }),
    )
    .describe("Array of items to generate document content for"),
  serviceChargeDetails: z
    .object({
      period: z.string().describe("Service charge period"),
      totalCharges: z.number().describe("Total service charge amount"),
      materialityThreshold: z
        .number()
        .describe("Overall materiality threshold"),
    })
    .describe("Service charge details, always provided"),
  detailedListingMetadata: PlanningAgentOutputSchema.describe(
    "Detailed listing metadata associated with the items, only for detailed listing items, for audit evidence items this can be an empty object",
  ),
  auditEvidenceDetailsMetadata: StandardsAgentOutputSchema.describe(
    "Audit evidence details associated with the items, only for audit evidence items, for detailed listing items this can be an empty object",
  ),
});

export const TestingAgentDtoSchema = z.object({
  flaggedItem: z.object({
    name: z.string().describe("Name of the flagged item"),
    amount: z.number().describe("Amount associated with the flagged item"),
    category: z.string().describe("Category of the flagged item"),
    year: z.number().describe("Year of the flagged item"),
  }),
  uploadedEvidence: z
    .array(
      z.object({
        evidenceType: z
          .string()
          .describe(
            "Primary evidence type label (may be generic, check metadata.evidenceTypes for actual types)",
          ),
        lineItems: z.array(
          z.object({
            name: z.string(),
            amount: z.number(),
            category: z.string(),
            year: z.number().optional(),
            notes: z.string().optional(),
          }),
        ),
        uploadedAt: z.string(),
        documentMetadata: z
          .object({
            filename: z.string(),
            fileType: z.string(),
            itemCount: z.number(),
          })
          .optional()
          .describe("Basic document metadata (legacy field)"),
        metadata: z
          .object({
            itemCount: z.number().optional(),
            categories: z.array(z.string()).optional(),
            employeeId: z.string().optional(),
            employeeName: z.string().optional(),
            invoiceNumber: z.string().optional(),
            referenceNumber: z.string().optional(),
            periodStart: z.string().optional(),
            periodEnd: z.string().optional(),
            supplier: z.string().optional(),
            paymentReference: z.string().optional(),
            documentComponents: z
              .array(z.string())
              .optional()
              .describe(
                "List of document components if multiple types in one upload",
              ),
            evidenceTypes: z
              .array(z.string())
              .optional()
              .describe(
                "CRITICAL: List of actual evidence types detected in this document (e.g., ['employment_contract', 'payroll_records', 'employer_ni_calculation'])",
              ),
            note: z
              .string()
              .optional()
              .describe(
                "Additional notes about document structure or contents",
              ),
          })
          .optional()
          .describe(
            "Full metadata from DocumentParser including evidenceTypes array",
          ),
      }),
    )
    .describe(
      "Array of all uploaded evidence documents, user will upload multiple times, each time adding to this array",
    ),
  standardAgentOutput: StandardsAgentOutputSchema.describe(
    "Output from the Standards Agent for context",
  ),
});

export const MarketResearchDtoSchema = z.object({
  itemsToBenchmark: z.array(
    z.object({
      itemName: z.string().describe("Name of the line item or employee role"),
      category: z
        .string()
        .describe(
          "Category (e.g., Management & Administration, Concierge Services)",
        ),
      claimedAmount: z.number().describe("Amount claimed in service charge"),
      evidencedAmount: z
        .number()
        .optional()
        .describe("Amount evidenced by documents (if tested)"),
      testResult: z
        .enum(["PASS", "FAIL", "INCONCLUSIVE"])
        .optional()
        .describe("Result from TestingAgent (if applicable)"),
      discrepancy: z.number().optional(),
      discrepancyPercentage: z.number().optional(),
    }),
  ),

  propertyDetails: z.object({
    unitCount: z.number(),
    location: z.string(),
    postcode: z.string(),
  }),

  auditYear: z.number(),
});

export const ReportAgentDtoSchema = z.object({
  auditMetadata: z.object({
    propertyAddress: z.string().describe("Address of the property, if available"),
    unitCount: z.number().describe("Number of units in the property"),
    location: z.string().describe("Location of the property, e.g., 'London Zone 2'"),
    postcode: z.string().describe("Postcode of the property if available"),
    auditPeriod: z.object({
      startDate: z.string(),
      endDate: z.string(),
    }),
    totalServiceCharge: z.number(),
    reportGeneratedDate: z.string(),
  }),
  statementItems: z
    .array(
      z.object({
        name: z.string().describe("Name of the statement item"),
        amount: z.number().describe("Amount of the statement item"),
        category: z.string().describe("Category of the statement item"),
        year: z.number().describe("Year of the statement item"),
      }),
    )
    .describe("Array of the initial statement items"),
  flaggedItems: z
    .array(RequiredListingSchema)
    .describe("Array of flagged items to research against market data"),
  evidenceDocuments: StandardsAgentOutputSchema.describe(
    "Samples and audit evidence details",
  ),
  testingResults: TestingAgentOutputSchema.describe("Testing results details"),
  marketResearchResults: MarketResearchOutputSchema.describe(
    "Market research details",
  ),
});

export const UIRouterResponseSchema = z.object({
  phase: z.number(),
  message: z.string().describe("Message to display to the user"),
  action: z.enum(["render_ui", "auto_continue"]),
  requiresUserApproval: z.boolean(),
  nextInteractionGoal: z.string(),
  // Flattened progress structure to avoid nesting depth limits
  progress: z.object({
    steps: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        status: z.enum(["pending", "current", "completed"]),
      }),
    ),
    // flaggedItems: z
    //   .array(
    //     z.object({
    //       name: z.string(),
    //       status: z.enum([
    //         "awaiting_listing",
    //         "listing_received",
    //         "awaiting_evidence",
    //         "evidence_received",
    //         "tested",
    //       ]),
    //       requiredEvidence: z.array(z.string()).optional(),
    //       testResult: z.enum(["Pass", "Fail"]).nullable().optional(),
    //     }),
    //   )
    //   .optional()
    // .describe("Real-time state of items in the Investigation phase"),
  }),
  flaggedItems: z
    .array(
      z.object({
        name: z.string().describe("Name of the flagged item"),
        status: z
          .string()
          .describe('Status (e.g., "awaiting_listing", "tested")'),
        requiredListings: z
          .array(z.string())
          .optional()
          .describe("Required detailed listings for the item"),
        listingStatus: z
          .enum(["not_received", "received"])
          .optional()
          .describe("Status of the detailed listing"),
        requiredEvidence: z
          .array(z.string())
          .optional()
          .describe("Required evidence documents for the item"),
        evidenceStatus: z
          .enum(["not_received", "received"])
          .optional()
          .describe("Status of the evidence documents"),
        testResult: z
          .enum(["Pass", "Fail"])
          .nullable()
          .optional()
          .describe("Result of testing the item"),
      }),
    )
    .optional()
    .describe("Real-time state of items in the Investigation phase"),
  uiComponent: z
    .enum([
      "parsed_data_review",
      "threshold_violation_report",
      "document_upload_prompt",
      "testing_results_review",
      "final_report",
      "none",
    ])
    .describe("Type of UI component to render"),
  uiComponentData: z.record(z.string(), z.any()).describe(
    "Component-specific data structured according to uiComponent type. " +
    "Router Phase 2 must populate ALL required fields as specified in router_phase2.md for each component type."
  ),
});

export type RouterResponse = z.infer<typeof RouterResponseSchema>;
