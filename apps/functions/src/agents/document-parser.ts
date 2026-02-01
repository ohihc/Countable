import { BaseAgent } from "./base-agent";
import { AgentContext } from "../types/internal.types";
import { GoogleGenAI } from "@google/genai";
import { logger } from "firebase-functions";

export interface DocumentParserInput {
  files: Array<{
    content: string; // Base64 encoded
    mimeType: string;
    filename: string;
  }>;
}

export interface ParsedLineItem {
  name: string;
  amount: number;
  category: string;
  year?: number;
  notes?: string;
}

export interface DocumentParserOutput {
  success: boolean;
  lineItems: ParsedLineItem[];
  totalAmount: number;
  currency: string;
  // extractedText: string;
  documentType: string;
  address?: {
    line1: string;
    line2?: string;
    postcode: string;
    country: string;
    countryIso: string;
  };
  metadata: {
    itemCount: number;
    categories: string[];
    processingTime: number;
  };
}

/**
 * Document Parser Agent
 *
 * Uses Gemini 3 Flash for multimodal document understanding.
 * Extracts structured cost data from PDFs and images.
 */
export class DocumentParserAgent extends BaseAgent<
  DocumentParserInput,
  DocumentParserOutput
> {
  readonly name = "DocumentParser";
  private ai: GoogleGenAI;
  // private cachedContentName: string | undefined = undefined; // Disabled until content > 1024 tokens
  private readonly MODEL = "models/gemini-3-flash-preview";

  constructor() {
    super({
      timeout: 60000, // 60 seconds for document processing
      maxRetries: 2,
      priority: "high",
    });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY not configured");
    }

    // Initialize GoogleGenAI client
    this.ai = new GoogleGenAI({ apiKey });
  }

  /**
   * Initialize or retrieve cached system instruction
   * Caching reduces costs for repeated document parsing operations
   *
   * NOTE: Currently disabled - system instruction is too small (260 tokens < 1024 minimum)
   */
  // private async ensureCache(): Promise<string | undefined> {
  //   return undefined;
  // }

  protected async executeCore(
    input: DocumentParserInput,
    context: AgentContext,
  ): Promise<DocumentParserOutput> {
    const startTime = Date.now();

    console.log("[DocumentParser] Starting document parsing", {
      sessionId: context.sessionId,
      fileCount: input.files.length,
    });

    if (!input.files || input.files.length === 0) {
      throw new Error("No files provided for parsing");
    }

    // Process first file (multi-file support can be added later)
    const file = input.files[0];

    const systemInstruction = `You are a financial document parser specializing in UK property service charge statements.

Analyze documents and extract ALL cost line items in a structured format.

If the document does not contain any cost information, respond with success: false and an empty list of line items and totalAmount as 0.

For each line item, extract:
- name: The service or cost description
- amount: The numeric cost (convert to number, no currency symbols)
- category: One of [Insurance, Maintenance, Management, Utilities, Repairs, Cleaning, Gardening, Other]
- year: The year if mentioned (e.g., 2024)
- notes: Any relevant details (optional)


Also identify:
- totalAmount: Sum of all line items
- currency: The currency used (default: GBP)
- documentType: One of [ServiceChargeStatement, Invoice, Receipt, ManagementAccounts]
- address: The property address if mentioned, formatted as:
  - line1: First line of address (street number and name)
  - line2: Second line if present (optional)
  - postcode: postcode
  - country: Full country name (default: United Kingdom)
  - countryIso: ISO 3166-1 alpha-2 code (default: GB)

Respond with valid JSON matching this schema:
{
  "success": boolean // MUST HAVE: true if costs found, false otherwise
  "lineItems": [
    {
      "name": string,
      "amount": number,
      "category": string,
      "year": number (optional),
      "notes": string (optional)
    }
  ],
  "totalAmount": number,
  "currency": string,
  "documentType": string,
  "address": {
    "line1": string,
    "line2": string (optional),
    "postcode": string,
    "country": string,
    "countryIso": string
  } (optional)
}

Extract every cost you find, even small amounts.`;

    try {
      // Cache disabled for now (content too small: 260 < 1024 tokens)
      // const cacheName = await this.ensureCache();

      // Use ai.models.generateContent API with Gemini 3 Flash
      const response = await this.ai.models.generateContent({
        model: this.MODEL,
        contents: [
          {
            role: "user",
            parts: [
              { text: systemInstruction },
              {
                inlineData: {
                  data: file.content,
                  mimeType: file.mimeType,
                },
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text;

      if (!text) {
        throw new Error("Empty response from Gemini");
      }

      console.log("[DocumentParser] Raw Gemini response received", {
        sessionId: context.sessionId,
        responseLength: text.length,
      });

      // Parse JSON response
      const parsedData = JSON.parse(text);

      // Calculate categories
      const categories = [
        ...new Set<string>(
          parsedData.lineItems.map((item: any) => item.category),
        ),
      ];

      const output: DocumentParserOutput = {
        lineItems: parsedData.lineItems,
        totalAmount: parsedData.totalAmount,
        currency: parsedData.currency || "GBP",
        // extractedText: text,
        documentType: parsedData.documentType || "ServiceChargeStatement",
        ...(parsedData.address && { address: parsedData.address }),
        metadata: {
          itemCount: parsedData.lineItems.length,
          categories,
          processingTime: Date.now() - startTime,
        },
      };

      console.log("[DocumentParser] Document parsed successfully", {
        sessionId: context.sessionId,
        output,
      });

      return output;
    } catch (error) {
      logger.error("[DocumentParser] Parsing failed", {
        sessionId: context.sessionId,
        error: error instanceof Error ? error.message : "Unknown error",
      });
      throw error;
    }
  }

  static getExampleOutput(fileName?: string): DocumentParserOutput {
    if (fileName === "wages-details.pdf") {
      return {
        success: true,
        lineItems: [
          // ============ MANAGEMENT & ADMINISTRATION ============
          {
            name: "Estate Manager",
            amount: 61452,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £54,000 | Employer NI (13.8%): £7,452 | Site Allocation: 100% | Full-time on-site manager, 100% dedicated to this property",
          },
          {
            name: "Assistant Manager",
            amount: 50072,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-002 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £44,000 | Employer NI (13.8%): £6,072 | Site Allocation: 100% | Full-time on-site assistant, 100% dedicated to this property",
          },
          {
            name: "Property Administrator",
            amount: 40968,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-003 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £36,000 | Employer NI (13.8%): £4,968 | Site Allocation: 100% | Full-time on-site administrator, 100% dedicated to this property",
          },
          {
            name: "Finance Administrator",
            amount: 34140,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-004 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £30,000 | Employer NI (13.8%): £4,140 | Site Allocation: 100% | Full-time on-site finance admin, 100% dedicated to this property",
          },

          // ============ CONCIERGE SERVICES ============
          {
            name: "Head Concierge",
            amount: 43244,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-005 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £38,000 | Employer NI (13.8%): £5,244 | Site Allocation: 100% | Full-time on-site head concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Day Shift A",
            amount: 38692,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-006 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Day Shift B",
            amount: 38692,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-007 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Day Shift C",
            amount: 38692,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-008 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Night Shift A",
            amount: 37554,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-009 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Night Shift B",
            amount: 37554,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-010 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
          },
          {
            name: "Concierge Officer - Night Shift C",
            amount: 37554,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-011 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
          },
          {
            name: "Relief Concierge A",
            amount: 36416,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-012 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
          },
          {
            name: "Relief Concierge B",
            amount: 36416,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-013 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
          },
          {
            name: "Relief Concierge C",
            amount: 36416,
            category: "Concierge Services",
            year: 2024,
            notes:
              "EMP-014 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
          },

          // ============ MAINTENANCE TEAM ============
          {
            name: "Building Supervisor",
            amount: 52348,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-015 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £46,000 | Employer NI (13.8%): £6,348 | Site Allocation: 100% | Full-time on-site building supervisor, 100% dedicated to this property",
          },
          {
            name: "Maintenance Technician A",
            amount: 45520,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-016 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
          },
          {
            name: "Maintenance Technician B",
            amount: 45520,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-017 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
          },
          {
            name: "Maintenance Technician C",
            amount: 45520,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-018 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
          },
          {
            name: "Handyperson A",
            amount: 37554,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-019 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time handyperson, 100% dedicated to this property",
          },
          {
            name: "Handyperson B",
            amount: 37554,
            category: "Maintenance Team",
            year: 2024,
            notes:
              "EMP-020 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time handyperson, 100% dedicated to this property",
          },

          // ============ CLEANING & GROUNDS ============
          {
            name: "Cleaning Supervisor",
            amount: 34140,
            category: "Cleaning & Grounds",
            year: 2024,
            notes:
              "EMP-021 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £30,000 | Employer NI (13.8%): £4,140 | Site Allocation: 100% | Full-time cleaning supervisor, 100% dedicated to this property",
          },
          {
            name: "Cleaner A",
            amount: 31864,
            category: "Cleaning & Grounds",
            year: 2024,
            notes:
              "EMP-022 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £28,000 | Employer NI (13.8%): £3,864 | Site Allocation: 100% | Full-time cleaner, 100% dedicated to this property",
          },
          {
            name: "Cleaner B",
            amount: 31864,
            category: "Cleaning & Grounds",
            year: 2024,
            notes:
              "EMP-023 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £28,000 | Employer NI (13.8%): £3,864 | Site Allocation: 100% | Full-time cleaner, 100% dedicated to this property",
          },

          // ============ HEAD OFFICE SUPPORT (ALLOCATED) ============
          {
            name: "Senior Property Manager (allocated)",
            amount: 27312,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-024 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £91,040 (Basic Pay: £80,000 | Employer NI: £11,040) | Site Allocation: 30% | Allocation Basis: Unit count (800/2,667 units) | Manages 3 properties plus regional oversight",
          },
          {
            name: "Finance Manager (allocated)",
            amount: 21622,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-025 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £73,970 (Basic Pay: £65,000 | Employer NI: £8,970) | Site Allocation: 29.23% | Allocation Basis: Time analysis (29.23% time spent on this property) | Shared across 5 properties",
          },
          {
            name: "HR Manager (allocated)",
            amount: 17070,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-026 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £68,280 (Basic Pay: £60,000 | Employer NI: £8,280) | Site Allocation: 25% | Allocation Basis: Equal distribution across 4 properties | Supports 4 properties equally",
          },
          {
            name: "Compliance Officer (allocated)",
            amount: 19346,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-027 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £62,590 (Basic Pay: £55,000 | Employer NI: £7,590) | Site Allocation: 30.9% | Allocation Basis: Compliance workload analysis | Regional compliance oversight",
          },
          {
            name: "IT Support (allocated)",
            amount: 14794,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-028 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £54,624 (Basic Pay: £48,000 | Employer NI: £6,624) | Site Allocation: 27.08% | Allocation Basis: Ticket volume (27.08% of total tickets) | IT support across 6 properties",
          },
          {
            name: "Legal Support (allocated)",
            amount: 12518,
            category: "Head Office Support",
            year: 2024,
            notes:
              "EMP-029 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £79,660 (Basic Pay: £70,000 | Employer NI: £9,660) | Site Allocation: 15.72% | Allocation Basis: Case hours (15.72% of billable hours) | Legal support across entire portfolio",
          },

          // ============ CONTINGENCY ============
          {
            name: "Contingency / Agency Staff Cover",
            amount: 5736,
            category: "Contingency",
            year: 2024,
            notes:
              "AGENCY-001 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £5,040 | Employer NI (13.8%): £696 | Site Allocation: 100% | Emergency cover for sick leave and holidays. Variable staffing throughout year",
          },
        ],
        totalAmount: 1048144,
        currency: "GBP",
        documentType: "Comprehensive Payroll and Site Allocation Schedule",
        address: {
          line1: "800-unit residential estate",
          line2: "London Zone 2",
          postcode: "N/A",
          country: "United Kingdom",
          countryIso: "GB",
        },
        metadata: {
          itemCount: 29,
          categories: [
            "Management & Administration",
            "Concierge Services",
            "Maintenance Team",
            "Cleaning & Grounds",
            "Head Office Support",
            "Contingency",
          ],
          processingTime: 1250,
        },
      };
    }

    if (fileName === "payslip.pdf") {
      return {
        success: true,
        lineItems: [
          {
            name: "Basic Salary - Estate Manager",
            amount: 4500.0,
            category: "Earnings",
            year: 2024,
            notes: "Monthly salary (£54,000 p.a.) - June 2024",
          },
          {
            name: "Income Tax",
            amount: -720.0,
            category: "Deductions",
            year: 2024,
            notes: "PAYE deduction - Tax Code 1257L",
          },
          {
            name: "National Insurance (Employee)",
            amount: -413.16,
            category: "Deductions",
            year: 2024,
            notes: "Employee NI contribution (12% on earnings above threshold)",
          },
          {
            name: "Pension Contribution (Employee)",
            amount: -225.0,
            category: "Deductions",
            year: 2024,
            notes: "Employee pension contribution (5% of gross salary)",
          },
          {
            name: "Employer National Insurance",
            amount: 621.0,
            category: "Employer Costs",
            year: 2024,
            notes: "Employer NI contribution (13.8% of gross salary)",
          },
          {
            name: "Employer Pension Contribution",
            amount: 135.0,
            category: "Employer Costs",
            year: 2024,
            notes: "Employer pension contribution (3% of gross salary)",
          },
        ],
        totalAmount: 3141.84,
        currency: "GBP",
        documentType: "Payslip",
        address: {
          line1: "Property Management Company Limited",
          line2: "123 Property Management House, London",
          postcode: "E14 5AB",
          country: "United Kingdom",
          countryIso: "GB",
        },
        metadata: {
          itemCount: 6,
          categories: ["Earnings", "Deductions", "Employer Costs"],
          processingTime: 450,
        },
      };
    }

    if (fileName === "employment-contract.pdf") {
      return {
        success: true,
        lineItems: [
          {
            name: "Employment Contract - Estate Manager",
            amount: 45520, // ❌ DISCREPANCY: Contract shows £40,000 base + £5,520 NI = £45,520
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Contract Date: 2023-11-15 | Employee Name: John Smith | Role: Estate Manager | Contract Term: Permanent | Annual Salary: £40,000 | Employer NI (13.8%): £5,520 | Total Employment Cost: £45,520 | Site Allocation: 100% (Clause 3.2: Employee shall work exclusively at 800-unit residential estate) | Start Date: 2024-01-01 | Signed: Employee & Managing Agent",
          },
        ],
        totalAmount: 45520,
        currency: "GBP",
        documentType: "Employment Contract",
        metadata: {
          itemCount: 1,
          categories: ["Management & Administration"],
          processingTime: 450,
        },
      };
    }

    if (fileName === "payroll-summary.pdf") {
      // Evidence Type: payroll_records (contains BOTH payslip data AND NI calculation)
      return {
        success: true,
        lineItems: [
          // ========== PAYSLIP DATA ==========
          {
            name: "Payslip October 2024 - Estate Manager",
            amount: 3793.33,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Employee: John Smith | Pay Period: 01/10/2024 - 31/10/2024 | Gross Pay: £3,333.33 | Employee Tax: £416.67 | Employee NI: £183.33 | Net Pay: £2,733.33 | Employer NI: £460.00 | Total Cost to Employer: £3,793.33 | Payment Method: BACS | Payment Date: 2024-10-28",
          },
          {
            name: "Payslip November 2024 - Estate Manager",
            amount: 3793.33,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Employee: John Smith | Pay Period: 01/11/2024 - 30/11/2024 | Gross Pay: £3,333.33 | Employee Tax: £416.67 | Employee NI: £183.33 | Net Pay: £2,733.33 | Employer NI: £460.00 | Total Cost to Employer: £3,793.33 | Payment Method: BACS | Payment Date: 2024-11-28",
          },
          {
            name: "Payslip December 2024 - Estate Manager",
            amount: 3793.34,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Employee: John Smith | Pay Period: 01/12/2024 - 31/12/2024 | Gross Pay: £3,333.34 | Employee Tax: £416.67 | Employee NI: £183.33 | Net Pay: £2,733.34 | Employer NI: £460.00 | Total Cost to Employer: £3,793.34 | Payment Method: BACS | Payment Date: 2024-12-28",
          },

          // ========== NI RECALCULATION WORKSHEET (EMBEDDED) ==========
          {
            name: "Annual NI Verification - Estate Manager",
            amount: 5520,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | EMPLOYER NI RECALCULATION WORKSHEET | Employee: John Smith | Tax Year: 2024/25 | Annual Gross Salary: £40,000 | NI Category: A (Standard Rate) | Secondary Threshold (2024/25): £9,100 per annum | Earnings Subject to NI: £30,900 (£40,000 - £9,100) | Employer NI Rate: 13.8% | CALCULATION: £30,900 × 13.8% = £4,264.20 | Monthly Employer NI (Calculated): £355.35 | Monthly Employer NI (Per Payslip): £460.00 | Annual NI (Per Payslips): £5,520 (£460 × 12) | Annual NI (Recalculated): £4,264.20 | DISCREPANCY IDENTIFIED: £1,255.80 annual difference | Payslip NI appears inflated vs HM Revenue & Customs calculation | Verified by: Payroll Accountant | Date: 2024-12-31",
          },

          // ========== ANNUALIZATION SUMMARY ==========
          {
            name: "Annual Payroll Summary - Estate Manager",
            amount: 45520,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | ANNUAL SUMMARY | Employee: John Smith | Total Months: 12 | Average Monthly Gross: £3,333.33 | Annual Gross Salary: £40,000 | Average Monthly Employer NI: £460.00 | Annual Employer NI (per payslips): £5,520 | Total Annual Employment Cost (per payslips): £45,520 | CROSS-CHECK with NI Calculation: Calculated NI should be £4,264.20, not £5,520 | Verified Total Cost (Corrected): £44,264.20 | Source: Q4 2024 Payslips + NI Recalculation Worksheet",
          },
        ],
        totalAmount: 62900, // Sum of all line items above (but notice the discrepancy notes)
        currency: "GBP",
        documentType:
          "Comprehensive Payroll Records with NI Verification (Oct-Dec 2024)",
        metadata: {
          itemCount: 5,
          categories: ["Management & Administration"],
          processingTime: 620,
          documentComponents: [
            "3 Monthly Payslips",
            "Employer NI Recalculation Worksheet",
            "Annual Payroll Summary",
          ],
          evidenceTypes: ["payroll_records", "employer_ni_calculation"],
          note: "Combined document containing both transaction-level payslip data and analytical NI verification. Testing Agent should recognize dual evidence types and perform both accuracy testing (payslips) and mathematical verification (NI calculation).",
        },
      };
    }

    if (fileName === "wages-bacs.pdf") {
      return {
        success: true,
        lineItems: [
          {
            name: "BACS Payment - October 2024 - Estate Manager",
            amount: 2733.33,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Transaction Date: 2024-10-28 | Payee: John Smith | Account: ****1234 | Sort Code: 20-00-00 | Payment Type: BACS | Reference: SALARY OCT24 | Net Amount: £2,733.33 | Debit from: Service Charge Account | Bank: Barclays Business",
          },
          {
            name: "BACS Payment - November 2024 - Estate Manager",
            amount: 2733.33,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Transaction Date: 2024-11-28 | Payee: John Smith | Account: ****1234 | Sort Code: 20-00-00 | Payment Type: BACS | Reference: SALARY NOV24 | Net Amount: £2,733.33 | Debit from: Service Charge Account | Bank: Barclays Business",
          },
          {
            name: "BACS Payment - December 2024 - Estate Manager",
            amount: 2733.34,
            category: "Management & Administration",
            year: 2024,
            notes:
              "EMP-001 | Transaction Date: 2024-12-28 | Payee: John Smith | Account: ****1234 | Sort Code: 20-00-00 | Payment Type: BACS | Reference: SALARY DEC24 | Net Amount: £2,733.34 | Debit from: Service Charge Account | Bank: Barclays Business",
          },
        ],
        totalAmount: 8200, // Net pay only (£2,733.33 × 3)
        currency: "GBP",
        documentType: "Bank Statement - BACS Transfer Report",
        metadata: {
          itemCount: 3,
          categories: ["Management & Administration"],
          processingTime: 320,
        },
      };
    }

    return {
      success: true,
      lineItems: [
        {
          name: "Wages incl. N.I",
          amount: 1310.18,
          category: "Management",
          year: 2024,
        },
        {
          name: "Office Costs (incl. IT)",
          amount: 16.29,
          category: "Management",
          year: 2024,
        },
        {
          name: "Office / Concierge Space Service Charge Contribution",
          amount: 0,
          category: "Other",
          year: 2024,
        },
        {
          name: "Training",
          amount: 17.2,
          category: "Other",
          year: 2024,
        },
        {
          name: "Uniforms",
          amount: 15.92,
          category: "Other",
          year: 2024,
        },
        {
          name: "Introductory Fee",
          amount: 40.81,
          category: "Management",
          year: 2024,
        },
        {
          name: "Electricity",
          amount: 998.84,
          category: "Utilities",
          year: 2024,
        },
        {
          name: "Telephone & Internet",
          amount: 3,
          category: "Utilities",
          year: 2024,
        },
        {
          name: "Water (Common Areas)",
          amount: 4.97,
          category: "Utilities",
          year: 2024,
        },
        {
          name: "BMU Maintenance and Testing",
          amount: 46.95,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Car park costs contribution",
          amount: 0,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "CCTV & Access Control Maintenance",
          amount: 15.68,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Cleaning: Materials and Light Bulbs",
          amount: 13.12,
          category: "Cleaning",
          year: 2024,
        },
        {
          name: "Cleaning: Windows & Façade",
          amount: 206.02,
          category: "Cleaning",
          year: 2024,
        },
        {
          name: "Communal Floor Cleaning",
          amount: 13.28,
          category: "Cleaning",
          year: 2024,
        },
        {
          name: "Communal Heating System Maintenance",
          amount: 80.07,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Door Entry System Maintenance",
          amount: 18.71,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Drainage Contract & Maintenance",
          amount: 18.63,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
          amount: 2.4,
          category: "Other",
          year: 2024,
        },
        {
          name: "Pest control costs",
          amount: 1.92,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Façade sliding doors",
          amount: 144.84,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Façade MaintenanceContract",
          amount: 72.42,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Fire & Smoke Systems Maintenance",
          amount: 37.69,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
          amount: 12,
          category: "Repairs",
          year: 2024,
        },
        {
          name: "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
          amount: 24.14,
          category: "Repairs",
          year: 2024,
        },
        {
          name: "General Repairs & Maintenance",
          amount: 27.32,
          category: "Repairs",
          year: 2024,
        },
        {
          name: "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
          amount: 0,
          category: "Other",
          year: 2024,
        },
        {
          name: "Landscape Maintenance - Estate",
          amount: 14.4,
          category: "Gardening",
          year: 2024,
        },
        {
          name: "Lift Maintenance & Repairs",
          amount: 145.14,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Lift Telephone",
          amount: 0.82,
          category: "Utilities",
          year: 2024,
        },
        {
          name: "Lightning Protection System Maintenance",
          amount: 1.17,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Mechanical & Electrical Plant Maintenance",
          amount: 653.88,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
          amount: 0,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Play Area Maintenance and Inspections",
          amount: 17.89,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Refuse Removal Costs",
          amount: 6,
          category: "Other",
          year: 2024,
        },
        {
          name: "Community Events",
          amount: 20.49,
          category: "Other",
          year: 2024,
        },
        {
          name: "Storm Water Outlet",
          amount: 52.92,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Television System Rental & Maintenance",
          amount: 15.09,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Travel Plan Costs",
          amount: 2.16,
          category: "Other",
          year: 2024,
        },
        {
          name: "Level 1 Maintenance",
          amount: 0,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Level 27 Maintenance",
          amount: 59.49,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Level 56 Maintenance",
          amount: 0,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Level 75 Maintenance",
          amount: 0,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Buildings (incl. Communal Contents, Terrorism, Liability)",
          amount: 1089.82,
          category: "Insurance",
          year: 2024,
        },
        {
          name: "Engineering",
          amount: 47.31,
          category: "Insurance",
          year: 2024,
        },
        {
          name: "Building Safety Act Costs",
          amount: 12.44,
          category: "Other",
          year: 2024,
        },
        {
          name: "Golden Thread Documentation",
          amount: 7.2,
          category: "Other",
          year: 2024,
        },
        {
          name: "Safety Report",
          amount: 7.2,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Safety Report Case",
          amount: 52.11,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Fire Fightning Equipment Check",
          amount: 2.81,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Apartment Door Inspection",
          amount: 32.13,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Digital Tracking Inspection",
          amount: 0.28,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Audit Fee",
          amount: 6.21,
          category: "Management",
          year: 2024,
        },
        {
          name: "Health and Safety Statutory Inspections",
          amount: 12.03,
          category: "Maintenance",
          year: 2024,
        },
        {
          name: "Building Safety Act Fee",
          amount: 42.65,
          category: "Management",
          year: 2024,
        },
        {
          name: "Management Fee",
          amount: 469.79,
          category: "Management",
          year: 2024,
        },
        {
          name: "Reserves",
          amount: 132.99,
          category: "Other",
          year: 2024,
        },
      ],
      totalAmount: 6046.82,
      currency: "GBP",
      documentType: "ServiceChargeStatement",
      metadata: {
        itemCount: 57,
        categories: [
          "Management",
          "Other",
          "Utilities",
          "Maintenance",
          "Cleaning",
          "Repairs",
          "Gardening",
          "Insurance",
        ],
        processingTime: 33526,
      },
    };
  }
}
