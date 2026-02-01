import z from "zod";
import fs from "node:fs";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { DocumentAgentDtoSchema } from "../types/router-response.schema";
import { getConfig } from "../config/environment";
import { LegalDocumentAgentOutputSchema } from "../types/legal-document-agent.schema";

export const executeLegalDocumentAgent = async (
  input: z.infer<typeof DocumentAgentDtoSchema>,
) => {
  const config = getConfig();
  const ai = new GoogleGenAI({
    apiKey: config.geminiApiKey,
  });

  const userPrompt = `
<context>
Request Type: ${input.requestType === "detailed_listing" ? "TYPE A - Detailed Listing Request (Multiple Flagged Items)" : "TYPE B - Audit Evidence Request (Single Sample)"}

Leaseholder Details:
- Name: [LEASEHOLDER_NAME]
- Property Address: [PROPERTY_ADDRESS]
- Lease Commencement: [LEASE_START_DATE]

Managing Agent Details:
- Company Name: [MANAGING_AGENT_NAME]
- Address: [MANAGING_AGENT_ADDRESS]

Service Charge Details:
- Period: ${input.serviceChargeDetails.period}
- Total Charges: £${input.serviceChargeDetails.totalCharges}
- Overall Materiality Threshold: £${input.serviceChargeDetails.materialityThreshold}

${
  input.requestType === "detailed_listing"
    ? `
Required Detailed Listings (ALL flagged items - generate SINGLE comprehensive letter):

Listings to request:
${JSON.stringify(input.detailedListingMetadata, null, 2)}

IMPORTANT: Generate ONE letter requesting ALL listings above. Create a numbered section for each listing.
`
    : `
Selected Sample for Testing (ONE item - generate SINGLE focused letter):

Sample details:
${JSON.stringify(input.auditEvidenceDetailsMetadata, null, 2)}

IMPORTANT: Generate ONE letter requesting evidence for THIS sample only. Do NOT include other samples.
`
}
</context>

<task>
Generate a complete Section 22 Landlord and Tenant Act 1985 inspection request letter.

${
  input.requestType === "detailed_listing"
    ? `
This is a TYPE A - DETAILED LISTING REQUEST.

For EACH listing in the array above:
1. Create a numbered section (1, 2, 3, etc.)
2. State the listing name and flagged item amount
3. Explain WHY the detailed breakdown is needed (translate audit assertions into plain English)
4. List the specific columns/information required from the input
5. Include RICS Code references where provided

Generate a SINGLE comprehensive letter covering ALL listings.
`
    : `
This is a TYPE B - AUDIT EVIDENCE REQUEST.

You are requesting specific supporting documents for ONE sampled item from a detailed listing that was previously provided.

For the sample above:
1. State the item description and amount clearly
2. Reference the detailed listing this came from (${input.auditEvidenceDetailsMetadata?.selectedSample.itemName || "the detailed schedule"})
3. List each required evidence item with:
   - Document name (e.g., "Employment Contract", "3 Months Payslips")
   - Specific requirements (what must be shown in the document)
   - Purpose in plain English (what will be verified)
4. Summarize what these documents will collectively verify

Generate a SINGLE focused letter for THIS ONE sample only.
`
}
</task>

<final_instruction>
Ensure the letter is professional, legally sound, and accessible to a non-lawyer leaseholder while maintaining statutory authority.

${
  input.requestType === "detailed_listing"
    ? "Maintain consistent structure across all listing sections in the letter. Use numbered sections (1, 2, 3...) for each listing."
    : "Keep the letter focused and concise since it covers only one sample. Use lettered sub-sections (a, b, c...) for evidence requirements."
}

The tone must be firm but not aggressive, citing Section 22 statutory rights without being threatening.
</final_instruction>
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userPrompt,
    config: {
      systemInstruction: fs.readFileSync(
        "src/agents/prompts/legal-document-agent.md",
        "utf-8",
      ),
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.MEDIUM,
        // DO NOT set temperature - keep default 1.0 for Gemini 3
      },
      // Structured output enforcement
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(LegalDocumentAgentOutputSchema),
    },
  });

  if (!response.text) {
    throw new Error("No outputs from UI router interaction");
  }

  return LegalDocumentAgentOutputSchema.parse(JSON.parse(response.text));
};
