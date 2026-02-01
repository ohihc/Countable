export const phase3Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: "2026-02-01T15:01:29.789Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXSG1WX2FkVEpIUGpya2RVUDNaaTYwUVk",
      },
      {
        status: "processing",
        data: {
          message: "Handing over to DocumentAgent to proceed...",
          arguments: {
            auditEvidenceDetailsMetadata: {
              complianceChecks: [],
              demoModeActive: false,
              listingAnalysis: {
                highestValueItem: "Wages incl. N.I",
                identifiedRisks: [
                  "Exceeds materiality threshold",
                  "Subjectivity of site-specific allocations",
                ],
                totalItems: 57,
                totalValue: 6046.82,
              },
              productionScalingNote:
                "In a production deployment, each flagged item would trigger multiple granular listings. For staffing, this includes separating raw payroll data from allocation workpapers and statutory filings.",
              selectedSample: {
                amount: 1310.18,
                description: "Wages incl. N.I",
                itemName: "Wages incl. N.I",
                percentageOfTotal: 21.66,
                requiredEvidence: [],
                selectionRationale:
                  "Item exceeds the calculated materiality threshold of £1,269.83.",
              },
            },
            detailedListingMetadata: {
              productionScalingNote:
                "In a production deployment, each flagged item would trigger multiple granular listings. For staffing, this includes separating raw payroll data from allocation workpapers and statutory filings.",
              requiredListings: [
                {
                  description:
                    "A consolidated schedule of all personnel costs charged to the service charge account, detailing individual employee components, statutory contributions (NI and Pension), and the specific methodology and percentage used to allocate these costs to the property.",
                  exampleFormat:
                    "EmployeeID | Period | Basic Pay | Employer NI | Pension | Total Gross | Site Allocation % | Amount Charged to SC",
                  flaggedItemCategory: "Management",
                  flaggedItemName: "Wages incl. N.I",
                  listingName:
                    "Comprehensive Payroll and Site Allocation Schedule",
                  productionScalingNote:
                    "In a production deployment, this integrated schedule would be split into three specialized listings: (1) A Payroll Transaction Ledger for individual pay components, (2) A Staff Allocation Matrix mapped to timesheets or contracts to verify the classification assertion, and (3) An HMRC RTI Reconciliation schedule to ensure the completeness of statutory deductions.",
                  rationale: {
                    isa315Assertion: [
                      "Occurrence",
                      "Accuracy",
                      "Classification",
                      "Cut-off",
                    ],
                    isa500EvidenceLevel: "internal_documentary",
                    professionalJudgment:
                      "Personnel costs are high-risk due to complex statutory calculations and the subjectivity of site-specific allocations. A single comprehensive schedule allows the auditor to simultaneously verify the mathematical accuracy of the NI/Wage calculation and the validity of the cost-sharing ratio applied to the service charge fund.",
                    ricsCodeReference:
                      "RICS 3.4 - Staffing costs and recovery transparency",
                  },
                  timeframe: {
                    endDate: "2023-12-31",
                    startDate: "2023-01-01",
                  },
                },
              ],
            },
            items: [
              {
                documentType: "detailed_listing",
                item: "Comprehensive Payroll and Site Allocation Schedule",
                timeframe: {
                  endDate: "2023-12-31",
                  startDate: "2023-01-01",
                },
              },
            ],
            requestType: "detailed_listing",
            serviceChargeDetails: {
              materialityThreshold: 1269.8322,
              period: "2024",
              totalCharges: 6046.82,
            },
          },
        },
        datetime: "2026-02-01T15:01:36.359Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMFdwX2FaZm5KOWlJeE44UDRadVI0QVU",
      },
      {
        status: "processing",
        data: {
          message: "DocumentAgent finished. Reviewing the output...",
          agentResult: {
            fileName: "Section_22_Request_Detailed_Listings_2024.json",
            fileContent:
              "[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\nBy Post and Email: [EMAIL_PLACEHOLDER]\n\nFrom:\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\nProperty: [PROPERTY_ADDRESS]\n\n**SUBJECT: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to formally exercise my statutory right under **Section 22(1) of the Landlord and Tenant Act 1985** to inspect accounts, receipts, and other documents relating to the service charges for the period ending 2024.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness under **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the items listed below to ensure costs have been correctly incurred and allocated to the property.\n\n1. **Comprehensive Payroll and Site Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\nA detailed breakdown is required to verify that these personnel charges are reasonable and comply with the lease obligations. This request is made in accordance with **RICS Service Charge Residential Management Code (2023) Section 3.4**, which mandates transparency regarding staffing costs and their recovery.\n\n**Required schedule format:**\n- **EmployeeID**: To identify individual staff roles and ensure consistency.\n- **Period**: To confirm the costs relate to the 2023-2024 financial period.\n- **Basic Pay, Employer NI, and Pension**: To verify the components of the gross charge and statutory compliance.\n- **Site Allocation %**: To explain how the cost is shared between this property and other managed sites.\n- **Amount Charged to SC**: To confirm the final figure matches the accounts.\n\n**Rationale:** \nPersonnel costs are a significant expenditure. This schedule is necessary to verify the mathematical accuracy of National Insurance and pension calculations, and to confirm that the percentage of staff time allocated to this property is fair and reflects actual service delivery.\n\n--- \n\n**Compliance with Statutory Deadlines**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to comply with this request within 21 days. To facilitate this process, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to [EMAIL_PLACEHOLDER].\n\nPlease be advised that under **Section 25 of the Landlord and Tenant Act 1985**, failure to comply with a Section 22 request without reasonable excuse is a summary offence.\n\nIf you require any clarification regarding the specific data points requested, please contact me within 3 working days. Otherwise, I look forward to receiving the requested documentation by [DATE + 21 DAYS].\n\nPlease confirm receipt of this letter within 3 working days.\n\nYours faithfully,\n\n\n[LEASEHOLDER_NAME]\nLeaseholder, [PROPERTY_ADDRESS]",
          },
        },
        datetime: "2026-02-01T15:01:47.520Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMFdwX2FaZm5KOWlJeE44UDRadVI0QVU",
      },
      {
        status: "processing",
        data: {
          message: "Workflow execution finished. Preparing summary...",
        },
        datetime: "2026-02-01T15:01:53.100Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXNG1wX2FjYXJLYmJNbnNFUHhaM2NnQWM",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXN0dwX2FiZUZJS0t2eE44UG1vUG84QVU",
        datetime: "2026-02-01T15:02:02.880Z",
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "I have identified the formal audit requirements and generated the statutory document requests. Please upload the 'Comprehensive Payroll and Site Allocation Schedule' to continue the investigation into the flagged personnel costs.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the detailed listing for 'Wages incl. N.I' for further verification.",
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
              {
                id: "final_review",
                label: "Final Review",
                status: "pending",
              },
              {
                id: "completion",
                label: "Completion",
                status: "pending",
              },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "awaiting_listing",
              requiredListings: [
                "Comprehensive Payroll and Site Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\nBy Post and Email: [EMAIL_PLACEHOLDER]\n\nFrom:\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\nProperty: [PROPERTY_ADDRESS]\n\n**SUBJECT: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to formally exercise my statutory right under **Section 22(1) of the Landlord and Tenant Act 1985** to inspect accounts, receipts, and other documents relating to the service charges for the period ending 2024.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness under **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the items listed below to ensure costs have been correctly incurred and allocated to the property.\n\n1. **Comprehensive Payroll and Site Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\nA detailed breakdown is required to verify that these personnel charges are reasonable and comply with the lease obligations. This request is made in accordance with **RICS Service Charge Residential Management Code (2023) Section 3.4**, which mandates transparency regarding staffing costs and their recovery.\n\n**Required schedule format:**\n- **EmployeeID**: To identify individual staff roles and ensure consistency.\n- **Period**: To confirm the costs relate to the 2023-2024 financial period.\n- **Basic Pay, Employer NI, and Pension**: To verify the components of the gross charge and statutory compliance.\n- **Site Allocation %**: To explain how the cost is shared between this property and other managed sites.\n- **Amount Charged to SC**: To confirm the final figure matches the accounts.\n\n**Rationale:** \nPersonnel costs are a significant expenditure. This schedule is necessary to verify the mathematical accuracy of National Insurance and pension calculations, and to confirm that the percentage of staff time allocated to this property is fair and reflects actual service delivery.\n\n--- \n\n**Compliance with Statutory Deadlines**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to comply with this request within 21 days. To facilitate this process, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to [EMAIL_PLACEHOLDER].\n\nPlease be advised that under **Section 25 of the Landlord and Tenant Act 1985**, failure to comply with a Section 22 request without reasonable excuse is a summary offence.\n\nIf you require any clarification regarding the specific data points requested, please contact me within 3 working days. Otherwise, I look forward to receiving the requested documentation by [DATE + 21 DAYS].\n\nPlease confirm receipt of this letter within 3 working days.\n\nYours faithfully,\n\n\n[LEASEHOLDER_NAME]\nLeaseholder, [PROPERTY_ADDRESS]",
            detailedListings: [
              {
                status: "pending_upload",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, detailing individual employee components, statutory contributions (NI and Pension), and the specific methodology and percentage used to allocate these costs to the property.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                isa315Assertion: [
                  "Occurrence",
                  "Accuracy",
                  "Classification",
                  "Cut-off",
                ],
                isa500EvidenceLevel: "internal_documentary",
                ricsCodeReference:
                  "RICS 3.4 - Staffing costs and recovery transparency",
                professionalJudgment:
                  "Personnel costs are high-risk due to complex statutory calculations and the subjectivity of site-specific allocations. A single comprehensive schedule allows the auditor to simultaneously verify the mathematical accuracy of the NI/Wage calculation and the validity of the cost-sharing ratio applied to the service charge fund.",
                startDate: "2023-01-01",
                endDate: "2023-12-31",
                exampleFormat:
                  "EmployeeID | Period | Basic Pay | Employer NI | Pension | Total Gross | Site Allocation % | Amount Charged to SC",
              },
            ],
            auditEvidence: [],
            auditEvidenceRequestDocuments: [],
            testingResults: [],
          },
        },
        datetime: "2026-02-01T15:02:02.880Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXN0dwX2FiZUZJS0t2eE44UG1vUG84QVU",
      },
    ],
  },
};
