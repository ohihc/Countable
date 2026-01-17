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
  lineItems: ParsedLineItem[];
  totalAmount: number;
  currency: string;
  extractedText: string;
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
  private readonly MODEL = 'models/gemini-3-flash-preview';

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
    context: AgentContext
  ): Promise<DocumentParserOutput> {
    const startTime = Date.now();

    logger.info("[DocumentParser] Starting document parsing", {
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

      logger.info("[DocumentParser] Raw Gemini response received", {
        sessionId: context.sessionId,
        responseLength: text.length,
      });

      // Parse JSON response
      const parsedData = JSON.parse(text);

      // Calculate categories
      const categories = [
        ...new Set<string>(
          parsedData.lineItems.map((item: any) => item.category)
        ),
      ];

      const output: DocumentParserOutput = {
        lineItems: parsedData.lineItems,
        totalAmount: parsedData.totalAmount,
        currency: parsedData.currency || "GBP",
        extractedText: text,
        documentType: parsedData.documentType || "ServiceChargeStatement",
        ...(parsedData.address && { address: parsedData.address }),
        metadata: {
          itemCount: parsedData.lineItems.length,
          categories,
          processingTime: Date.now() - startTime,
        },
      };

      logger.info("[DocumentParser] Document parsed successfully", {
        sessionId: context.sessionId,
        itemCount: output.metadata.itemCount,
        categories: output.metadata.categories,
        totalAmount: output.totalAmount,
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
}
