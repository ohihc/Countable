import { z } from 'zod';

// Category enum for cost line items
const CategorySchema = z.enum([
  'Insurance',
  'Maintenance',
  'Management',
  'Utilities',
  'Repairs',
  'Cleaning',
  'Gardening',
  'Other'
]);

// Document type enum
const DocumentTypeSchema = z.enum([
  'ServiceChargeStatement',
  'Invoice',
  'Receipt',
  'ManagementAccounts'
]);

// Line item schema
const ParsedLineItemSchema = z.object({
  name: z.string().describe('The service or cost description'),
  amount: z.number().describe('The numeric cost (no currency symbols)'),
  category: CategorySchema,
  year: z.number().optional().describe('The year if mentioned (e.g., 2024)'),
  notes: z.string().optional().describe('Any relevant details')
});

// Address schema
const AddressSchema = z.object({
  line1: z.string().describe('First line of address (street number and name)'),
  line2: z.string().optional().describe('Second line if present'),
  postcode: z.string().describe('Postcode'),
  country: z.string().default('United Kingdom').describe('Full country name'),
  countryIso: z.string().default('GB').describe('ISO 3166-1 alpha-2 code')
});

// Main Document Parser Output Schema
export const DocumentParserOutputSchema = z.object({
  success: z.boolean().describe('true if costs found, false otherwise'),
  lineItems: z.array(ParsedLineItemSchema).describe('Array of extracted cost line items'),
  totalAmount: z.number().describe('Sum of all line items'),
  currency: z.string().default('GBP').describe('The currency used'),
  documentType: DocumentTypeSchema.describe('Type of document parsed'),
  address: AddressSchema.optional().describe('Property address if mentioned')
});

export type DocumentParserOutputType = z.infer<typeof DocumentParserOutputSchema>;

// Export individual schemas for reuse
export { ParsedLineItemSchema, AddressSchema, CategorySchema, DocumentTypeSchema };
