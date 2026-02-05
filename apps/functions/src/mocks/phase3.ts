export const phase3Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXLXFPQ2FadjVLcE95a2RVUHBOU05vUU0",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon DocumentAgent to handle this task...",
          arguments: {
            auditEvidenceDetailsMetadata: {
              complianceChecks: [],
              demoModeActive: false,
              listingAnalysis: {
                highestValueItem: "Wages incl. N.I",
                identifiedRisks: [
                  "High-risk area due to complex allocation across portfolios.",
                ],
                totalItems: 58,
                totalValue: 6046.82,
              },
              productionScalingNote:
                "The system identifies flagged items and consolidates audit requirements into comprehensive schedules during the demo. In full production, these are split into specialized granular listings mapped to specific sub-ledgers.",
              selectedSample: {
                amount: 1310.18,
                description: "Personnel costs including National Insurance.",
                itemName: "Wages incl. N.I",
                percentageOfTotal: 21.67,
                requiredEvidence: [],
                selectionRationale:
                  "Exceeds materiality threshold and represents a sensitive cost category per RICS best practices.",
              },
            },
            detailedListingMetadata: {
              productionScalingNote:
                "In a production environment, this request would be decomposed into three distinct listings: 1) Anonymized Payroll Transaction Ledger (for Accuracy), 2) Staffing Allocation Matrix (for Allocation/RICS compliance), and 3) A Statutory Contribution Reconciliation (for NI/Pension verification).",
              requiredListings: [
                {
                  description:
                    "A consolidated schedule of all personnel costs charged to the service charge account, including transaction-level payroll data, employer tax contributions, and site-specific allocation percentages.",
                  exampleFormat:
                    "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
                  flaggedItemCategory: "Management",
                  flaggedItemName: "Wages incl. N.I",
                  listingName:
                    "Comprehensive Payroll and Staff Allocation Schedule",
                  productionScalingNote:
                    "In a production environment, this request would be decomposed into three distinct listings.",
                  rationale: {
                    isa315Assertion: [
                      "Occurrence",
                      "Accuracy",
                      "Cut-off",
                      "Classification",
                      "Allocation",
                    ],
                    isa500EvidenceLevel: "internal_documentary",
                    professionalJudgment:
                      "Personnel costs are often high-risk in residential management due to complex allocation across portfolios. A single schedule capturing both the total cost and the methodology for assigning a portion to this specific property is essential to verify that only site-specific labor is being charged.",
                    ricsCodeReference:
                      "RICS 3.2 - Service breakdown and staffing transparency",
                  },
                  timeframe: { endDate: "2023-12-31", startDate: "2023-01-01" },
                },
              ],
            },
            items: [
              {
                documentType: "detailed listing",
                item: "Comprehensive Payroll and Staff Allocation Schedule",
                timeframe: { endDate: "2023-12-31", startDate: "2023-01-01" },
              },
            ],
            requestType: "detailed_listing",
            serviceChargeDetails: {
              materialityThreshold: 1269.83,
              period: "2024-01-01 to 2024-12-31",
              totalCharges: 6046.82,
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXQktTQ2FiM1JCdEg2N004UHJwZkQyUUU",
      },
      {
        status: "processing",
        data: {
          message: "DocumentAgent is done. Evaluating the findings...",
          agentResult: {
            fileName: "Section_22_Inspection_Request_Detailed_Listings.md",
            fileContent:
              "[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n[PROPERTY_ADDRESS]\n\n[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Sent via [Post/Email: EMAIL_PLACEHOLDER]**\n\n**Subject: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\n**RE: [PROPERTY_ADDRESS] - Statutory Request for Information**\n\nI am writing to you in my capacity as a leaseholder at the above property. This letter constitutes a formal request under **Section 22(1) of the Landlord and Tenant Act 1985** (as amended) to inspect accounts, receipts, and other documents associated with the service charge for the period **1 January 2024 to 31 December 2024**.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness and ensure they have been properly incurred in accordance with **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the item(s) listed below.\n\n### **Required Detailed Listings**\n\n1.  **Comprehensive Payroll and Staff Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\n    We require a detailed breakdown of all personnel costs charged to the service charge account to verify that these costs relate specifically to this property and have been calculated accurately.\n\n    **Required schedule format and data points:**\n    - Employee ID and Role\n    - Pay Period and Gross Pay\n    - Employer National Insurance and Pension contributions\n    - Total Cost per employee\n    - Site Allocation Percentage (%) and the specific Allocation Basis (e.g., hours worked on-site)\n    - Final Allocated Amount charged to this property\n\n    **Rationale:** Personnel costs represent a significant portion of the management budget. We need to verify that the staff being charged for actually performed duties at this site, that the time was allocated correctly between different properties in your portfolio, and that the financial calculations for taxes and pensions are correct. This request aligns with **RICS Service Charge Residential Management Code (3rd Edition), Section 3.2**, regarding staffing transparency and service breakdown.\n\n### **Statutory Compliance**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide these facilities for inspection within **21 days** of receipt of this notice. \n\nTo facilitate an efficient review, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to **[EMAIL_PLACEHOLDER]**. Providing these documents digitally will satisfy the requirement to afford me facilities for inspecting the documents and taking copies.\n\nPlease be aware that failure to comply with a request under Section 22 without reasonable excuse is a summary offence under **Section 25 of the Landlord and Tenant Act 1985**.\n\n### **Next Steps**\n\nPlease confirm receipt of this letter within 3 working days. If you require any clarification regarding the specific data points requested, please contact me within this same period to ensure the 21-day statutory deadline is met.\n\nI look forward to receiving the requested schedules shortly.\n\nYours faithfully,\n\n\n\n[LEASEHOLDER_NAME]",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXQktTQ2FiM1JCdEg2N004UHJwZkQyUUU",
      },
      {
        status: "processing",
        data: { message: "All tasks completed. Compiling the path forward..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXRUtTQ2FZSGNOT3p4N004UDFZS1c2QUU",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSGFTQ2FjbkVBZk9Ra2RVUDA1ZlprUWM",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "A formal Section 22 Inspection Request has been generated to obtain the required detailed listing for payroll. Please review the request letter and upload the 'Comprehensive Payroll and Staff Allocation Schedule' once received from the managing agent.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the requested detailed listing to proceed with the audit investigation.",
          progress: {
            steps: [
              {
                id: "extraction",
                label: "Data Extraction",
                status: "completed",
              },
              {
                id: "assessment",
                label: "Risk Assessment",
                status: "completed",
              },
              {
                id: "investigation",
                label: "Investigation & Testing",
                status: "current",
              },
              { id: "final_review", label: "Final Review", status: "pending" },
              { id: "completion", label: "Completion", status: "pending" },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "awaiting_listing",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n[PROPERTY_ADDRESS]\n\n[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Sent via [Post/Email: EMAIL_PLACEHOLDER]**\n\n**Subject: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\n**RE: [PROPERTY_ADDRESS] - Statutory Request for Information**\n\nI am writing to you in my capacity as a leaseholder at the above property. This letter constitutes a formal request under **Section 22(1) of the Landlord and Tenant Act 1985** (as amended) to inspect accounts, receipts, and other documents associated with the service charge for the period **1 January 2024 to 31 December 2024**.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness and ensure they have been properly incurred in accordance with **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the item(s) listed below.\n\n### **Required Detailed Listings**\n\n1.  **Comprehensive Payroll and Staff Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\n    We require a detailed breakdown of all personnel costs charged to the service charge account to verify that these costs relate specifically to this property and have been calculated accurately.\n\n    **Required schedule format and data points:**\n    - Employee ID and Role\n    - Pay Period and Gross Pay\n    - Employer National Insurance and Pension contributions\n    - Total Cost per employee\n    - Site Allocation Percentage (%) and the specific Allocation Basis (e.g., hours worked on-site)\n    - Final Allocated Amount charged to this property\n\n    **Rationale:** Personnel costs represent a significant portion of the management budget. We need to verify that the staff being charged for actually performed duties at this site, that the time was allocated correctly between different properties in your portfolio, and that the financial calculations for taxes and pensions are correct. This request aligns with **RICS Service Charge Residential Management Code (3rd Edition), Section 3.2**, regarding staffing transparency and service breakdown.\n\n### **Statutory Compliance**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide these facilities for inspection within **21 days** of receipt of this notice. \n\nTo facilitate an efficient review, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to **[EMAIL_PLACEHOLDER]**. Providing these documents digitally will satisfy the requirement to afford me facilities for inspecting the documents and taking copies.\n\nPlease be aware that failure to comply with a request under Section 22 without reasonable excuse is a summary offence under **Section 25 of the Landlord and Tenant Act 1985**.\n\n### **Next Steps**\n\nPlease confirm receipt of this letter within 3 working days. If you require any clarification regarding the specific data points requested, please contact me within this same period to ensure the 21-day statutory deadline is met.\n\nI look forward to receiving the requested schedules shortly.\n\nYours faithfully,\n\n\n\n[LEASEHOLDER_NAME]",
            detailedListings: [
              {
                status: "pending_upload",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, including transaction-level payroll data, employer tax contributions, and site-specific allocation percentages.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                isa315Assertion: [
                  "Occurrence",
                  "Accuracy",
                  "Cut-off",
                  "Classification",
                  "Allocation",
                ],
                isa500EvidenceLevel: "internal_documentary",
                ricsCodeReference:
                  "RICS 3.2 - Service breakdown and staffing transparency",
                professionalJudgment:
                  "Personnel costs are often high-risk in residential management due to complex allocation across portfolios. A single schedule capturing both the total cost and the methodology for assigning a portion to this specific property is essential to verify that only site-specific labor is being charged.",
                startDate: "2023-01-01",
                endDate: "2023-12-31",
                exampleFormat:
                  "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
              },
            ],
            auditEvidence: [],
            auditEvidenceRequestDocuments: [],
            testingResults: [],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSGFTQ2FjbkVBZk9Ra2RVUDA1ZlprUWM",
      },
    ],
  },
};
