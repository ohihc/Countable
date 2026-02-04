import { z } from "zod";

// Line item schema
const ParsedLineItemSchema = z.object({
  name: z.string().describe("The service or cost description"),
  amount: z.number().describe("The numeric cost (no currency symbols)"),
  category: z.string().describe("The category of the cost"),
  year: z.number().optional().describe("The year if mentioned (e.g., 2024)"),
  notes: z.string().optional().describe("Any relevant details"),
});

// Address schema
const AddressSchema = z.object({
  line1: z.string().describe("First line of address (street number and name)"),
  line2: z.string().optional().describe("Second line if present"),
  postcode: z.string().describe("Postcode"),
  country: z.string().default("United Kingdom").describe("Full country name"),
  countryIso: z.string().default("GB").describe("ISO 3166-1 alpha-2 code"),
});

// Main Document Parser Output Schema
export const DocumentParserOutputSchema = z.object({
  success: z.boolean().describe("true if costs found, false otherwise"),
  lineItems: z
    .array(ParsedLineItemSchema)
    .describe("Array of extracted cost line items, return empty if none found"),
  totalAmount: z.number().describe("Sum of all line items, 0 if none found"),
  currency: z
    .string()
    .default("GBP")
    .describe("The currency used. Default is GBP"),
  documentType: z
    .string()
    .nullable()
    .describe("Type of document parsed - be specific about what evidence type it is"),
  address: AddressSchema.optional().describe("Property address if mentioned"),
  metadata: z
    .object({
      itemCount: z
        .number()
        .describe("Number of line items extracted")
        .optional(),
      categories: z
        .array(z.string())
        .describe("List of categories identified in line items")
        .optional(),
      processingTime: z
        .number()
        .describe("Time taken to parse document in milliseconds")
        .optional(),
      employeeId: z
        .string()
        .optional()
        .describe("Employee ID from payroll/employment documents"),
      employeeName: z
        .string()
        .optional()
        .describe("Employee name from payroll/employment documents"),
      invoiceNumber: z
        .string()
        .optional()
        .describe("Invoice number from invoice documents"),
      referenceNumber: z
        .string()
        .optional()
        .describe("Reference number from any document"),
      periodStart: z
        .string()
        .optional()
        .describe("Period start date (YYYY-MM-DD format)"),
      periodEnd: z
        .string()
        .optional()
        .describe("Period end date (YYYY-MM-DD format)"),
      supplier: z
        .string()
        .optional()
        .describe("Supplier/contractor name"),
      paymentReference: z
        .string()
        .optional()
        .describe("Payment reference from bank statements"),
      documentComponents: z
        .array(z.string())
        .optional()
        .describe("List of document components if multiple types in one upload (e.g., ['Payslips', 'NI Calculation'])"),
      evidenceTypes: z
        .array(z.string())
        .optional()
        .describe("List of evidence types detected (e.g., ['payroll_records', 'employment_contract'])"),
      note: z
        .string()
        .optional()
        .describe("Additional notes about the document structure or contents"),
    })
    .optional()
    .describe("Document metadata with standardized fields"),
});

export type DocumentParserOutputType = z.infer<
  typeof DocumentParserOutputSchema
>;

// Export individual schemas for reuse
export { ParsedLineItemSchema, AddressSchema };
