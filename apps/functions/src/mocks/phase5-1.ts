export const phase5_1_Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message:
            "Assessing the workflow to identify the next required agent...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXczZTQ2FhZWxLdEhqbnNFUHVfYVJ3UWs",
      },
      {
        status: "processing",
        data: {
          message: "Initiating DocumentParser for the next phase...",
          arguments: {
            fileName: "employment-contract_payroll_NI_reconciliation.pdf",
            fileSize: 524288,
            fileType: "application/pdf",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeEtTQ2FmR05BdFd1eE44UGhNcXg0QVk",
      },
      {
        status: "processing",
        data: {
          message: "DocumentParser finished. Reviewing the output...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Basic Salary (Annual Contracted)",
                amount: 40000,
                category: "Management",
                year: 2024,
                notes: "Paid monthly in arrears",
              },
              {
                name: "Employer National Insurance (Annual Contracted)",
                amount: 5520,
                category: "Management",
                year: 2024,
                notes: "13.8% of gross salary",
              },
              {
                name: "Total Employer Cost (October 2024)",
                amount: 3793.33,
                category: "Management",
                year: 2024,
                notes: "Includes £460.00 Employer NI",
              },
              {
                name: "Total Employer Cost (November 2024)",
                amount: 3793.33,
                category: "Management",
                year: 2024,
                notes: "Includes £460.00 Employer NI",
              },
              {
                name: "Total Employer Cost (December 2024)",
                amount: 3793.34,
                category: "Management",
                year: 2024,
                notes: "Includes £460.00 Employer NI",
              },
              {
                name: "Corrected Total Annual Cost (Audit Re-calculation)",
                amount: 44264.2,
                category: "Management",
                year: 2024,
                notes: "Based on recalculated NI of £4,264.20",
              },
            ],
            totalAmount: 101164.2,
            currency: "GBP",
            documentType:
              "Employment Contract and Comprehensive Payroll Records with NI Verification",
            metadata: {
              itemCount: 6,
              categories: ["Management"],
              employeeId: "EMP-001",
              employeeName: "Estate Manager Name",
              referenceNumber: "EMP-001",
              periodStart: "2024-10-01",
              periodEnd: "2024-12-31",
              supplier: "Property Management Company Limited",
              documentComponents: [
                "Permanent Employment Agreement",
                "Monthly Payslips (Oct-Dec 2024)",
                "NI Recalculation Worksheet",
                "Annual Anualisation Summary",
              ],
              evidenceTypes: [
                "employment_contract",
                "payroll_records",
                "employer_ni_calculation",
              ],
              note: "Combined evidence package containing original employment terms and actual Q4 payroll data. Audit verification indicates a £1,255.80 NI discrepancy between payslips and HMRC calculations.",
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeEtTQ2FmR05BdFd1eE44UGhNcXg0QVk",
      },
      {
        status: "processing",
        data: { message: "All tasks completed. Compiling the path forward..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIWMmFTQ2FhWHVQSmZZdmRJUDBLX0RNQQ",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNEtTQ2FmNk9OdFBldmRJUGdaaUVzUVk",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "Audit evidence for 'Estate Manager (EMP-001)' has been successfully parsed. Automatically continuing to the Testing Agent to validate the evidence against the payroll listing and budget statement.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Proceed to substantive testing to verify the accuracy and occurrence of the reported wages.",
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
              status: "evidence_received",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNEtTQ2FmNk9OdFBldmRJUGdaaUVzUVk",
      },
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNEtTQ2FmNk9OdFBldmRJUGdaaUVzUVk",
      },
      {
        status: "processing",
        data: {
          message: "Engaging with TestingAgent to process the request...",
          arguments: {
            flaggedItem: {
              amount: 1310.18,
              category: "Management",
              name: "Wages incl. N.I",
              year: 2024,
            },
            standardAgentOutput: {
              complianceChecks: [
                {
                  consequence:
                    "Breach of RICS Code if leaseholders are subsidizing the managing agent's corporate staff.",
                  requirement:
                    "RICS Service Charge Residential Management Code (Staffing)",
                  testProcedure:
                    "Verify that the Estate Manager's costs do not include corporate overheads and that 100% dedication to the site is documented.",
                },
                {
                  consequence:
                    "Overcharge to service charge account if NI is miscalculated or applied to exempt items.",
                  requirement: "Statutory NI Thresholds 2024/25",
                  testProcedure:
                    "Recalculate Employer NI contributions using the current £9,100 per annum secondary threshold.",
                },
              ],
              demoModeActive: true,
              listingAnalysis: {
                highestValueItem: "Estate Manager (EMP-001)",
                identifiedRisks: [
                  "Significant reliance on subjective allocation bases (Time Analysis, Workload, Ticket Volume) for head office staff (EMP-024 to EMP-029)",
                  "High concentration of value in on-site management staff exceeding materiality by over 4,800%",
                  "Potential for overlapping costs between permanent Relief Concierges (EMP-012-014) and Agency Staff (AGENCY-001)",
                ],
                totalItems: 30,
                totalValue: 1048146,
              },
              productionScalingNote:
                "In production, per ISA 530, a population of 30 items would require a minimum sample of 10 items or 30% of the total value (£314,443.80), whichever is higher. All items exceeding the performance materiality threshold of £1,269.83 would be stratified for 100% testing. This demo selects the most material item to illustrate the evidence determination process.",
              selectedSample: {
                amount: 61452,
                description: "Full-time on-site manager, 100% dedicated",
                itemName: "Estate Manager (EMP-001)",
                percentageOfTotal: 5.86,
                requiredEvidence: [
                  {
                    evidenceName: "Employment Contract",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Managing Agent HR/Payroll Dept",
                    purpose:
                      "Verify existence of the employee and rights/obligations regarding salary amount.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Signed contract confirming job title, start date, and agreed gross salary and benefits package.",
                  },
                  {
                    evidenceName: "Full-Year Payroll Summary (P11)",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Managing Agent Payroll Dept",
                    purpose:
                      "Verify the accuracy of the total amount charged to the service charge fund.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Cumulative payroll record for the 2024 period showing gross pay, Employer NI, and Employer Pension contributions for EMP-001.",
                  },
                  {
                    evidenceName: "Employer NI and Pension Recalculation",
                    evidenceType: "RECALCULATION",
                    obtainFrom: "Auditor Independent Workpaper",
                    purpose:
                      "Verify mathematical accuracy and compliance with UK statutory rates.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Independent calculation of Employer NI at 13.8% above the secondary threshold and pension contributions against the gross salary.",
                  },
                  {
                    evidenceName: "Bank Payment Proof (3 months)",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Managing Agent Finance Dept",
                    purpose:
                      "Verify occurrence of payment and that funds left the service charge bank account.",
                    reliabilityLevel: "medium",
                    specificRequirement:
                      "Redacted bank statements or BACS file showing the net salary payment to EMP-001 for March, June, and December 2024.",
                  },
                ],
                selectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend. This item carries the highest materiality risk and serves as a benchmark for on-site staff cost verification.",
              },
            },
            uploadedEvidence: [
              {
                evidenceType:
                  "Comprehensive Payroll and Site Allocation Schedule",
                lineItems: [
                  {
                    amount: 61452,
                    category: "Management",
                    name: "Estate Manager (EMP-001)",
                    notes: "Full-time on-site manager, 100% dedicated",
                    year: 2024,
                  },
                  {
                    amount: 27312,
                    category: "Management",
                    name: "Senior Property Manager (allocated) (EMP-024)",
                    notes: "Allocated 30.00% based on unit count",
                    year: 2024,
                  },
                ],
                metadata: {
                  evidenceTypes: [
                    "payroll_records",
                    "site_allocation_schedule",
                  ],
                  itemCount: 30,
                  supplier: "Property Management Company Limited",
                },
                uploadedAt: "2024-05-22T10:00:00Z",
              },
              {
                evidenceType:
                  "Employment Contract and Comprehensive Payroll Records with NI Verification",
                lineItems: [
                  {
                    amount: 40000,
                    category: "Management",
                    name: "Basic Salary (Annual Contracted)",
                    notes: "Paid monthly in arrears",
                    year: 2024,
                  },
                  {
                    amount: 5520,
                    category: "Management",
                    name: "Employer National Insurance (Annual Contracted)",
                    notes: "13.8% of gross salary",
                    year: 2024,
                  },
                  {
                    amount: 44264.2,
                    category: "Management",
                    name: "Corrected Total Annual Cost (Audit Re-calculation)",
                    notes: "Based on recalculated NI of £4,264.20",
                    year: 2024,
                  },
                ],
                metadata: {
                  employeeId: "EMP-001",
                  employeeName: "Estate Manager Name",
                  evidenceTypes: [
                    "employment_contract",
                    "payroll_records",
                    "employer_ni_calculation",
                  ],
                  itemCount: 6,
                },
                uploadedAt: "2024-05-22T11:00:00Z",
              },
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNnFTQ2FmX0RFcG5ZdmRJUGx0M2I2QTA",
      },
      {
        status: "processing",
        data: {
          message: "Task by TestingAgent complete. Processing results...",
          agentResult: {
            testResult: "inconclusive",
            evidencedAmount: 44264.2,
            discrepancy: 17187.8,
            discrepancyPercentage: 27.97,
            confidence: 75,
            evidenceReceived: [
              "payroll_records",
              "site_allocation_schedule",
              "employment_contract",
              "employer_ni_calculation",
            ],
            missingEvidence: ["Bank Payment Proof (3 months)"],
            testsPassed: [
              "Existence: Employment contract (EMP-001) exists and defines base salary",
              "Mathematical Accuracy: Site allocation schedule correctly calculates percentages for secondary staff",
            ],
            testsFailed: [],
            partialFindings: [
              {
                evidenceType: "employer_ni_calculation",
                finding:
                  "Auditor recalculation indicates that Employer National Insurance has been charged as a flat 13.8% of gross salary (£5,520) without applying the statutory £9,100 secondary threshold. The correct cost should be £4,264.20.",
              },
              {
                evidenceType: "payroll_records",
                finding:
                  "There is a significant variance of £17,187.80 between the total annual cost claimed in the payroll schedule (£61,452) and the contracted salary plus NI costs (£44,264.20) for the Estate Manager.",
              },
              {
                evidenceType: "site_allocation_schedule",
                finding:
                  "While the Estate Manager is 100% dedicated, the schedule lacks a time-sheet or log to corroborate the 100% allocation against corporate duties as required by RICS Code. Note: In production deployment, the system would dynamically request a 'Time Allocation Log' to strengthen this test, but for demo purposes we maintain the original evidence scope.",
              },
            ],
            redFlags: [
              {
                severity: "high",
                description:
                  "Material discrepancy (27.97%) identified between the management's payroll schedule and the underlying employment contract terms.",
              },
              {
                severity: "medium",
                description:
                  "Systemic miscalculation of Employer National Insurance by failing to apply the £9,100 annual tax-free threshold.",
              },
            ],
            overallConclusion:
              "The audit of the Estate Manager's wages is currently inconclusive because bank payment records have not been provided. Our initial review found that the amount claimed (£61,452) is significantly higher than the employee's contract and taxes would suggest (£44,264.20). This potential overcharge of £17,187.80 stems from a mismatch between the payroll list and the contract, as well as an error in how National Insurance was calculated. We cannot confirm if these higher amounts were actually paid until we see the bank statements.",
            testingRound: 4,
            canConclude: false,
            isaReferences: [
              "ISA (UK) 500 (Audit Evidence)",
              "ISA (UK) 315 (Identifying and Assessing Risks of Material Misstatement)",
              "ISA (UK) 240 (The Auditor's Responsibilities Relating to Fraud)",
              "RICS Service Charge Residential Management Code",
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNnFTQ2FmX0RFcG5ZdmRJUGx0M2I2QTA",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIWQ2FXQ2FmdkdHb3JkMjhvUDQ5M3ZZUQ",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSXFXQ2FhX2lNS2k2eE44UG9JTFlxUTA",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "Substantive testing for 'Wages incl. N.I' is inconclusive. While an employment contract and payroll records were processed, we identified a £17,187.80 (27.97%) discrepancy between the claimed amount and the contracted salary. Additionally, Employer NI has been miscalculated. We require the missing Bank Payment Proof to confirm if the higher amounts were actually paid.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the missing Bank Payment Proof for the Estate Manager (EMP-001) to conclude the investigation.",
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
              status: "awaiting_evidence",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[LEASEHOLDER_NAME]\\n[LEASEHOLDER_ADDRESS]\\n[PROPERTY_ADDRESS]\\n\\n[DATE]\\n\\n[MANAGING_AGENT_NAME]\\n[MANAGING_AGENT_ADDRESS]\\n\\n**Sent via [Post/Email: EMAIL_PLACEHOLDER]**\\n\\n**Subject: Section 22 Inspection Request - Detailed Service Charge Listings**\\n\\nDear [MANAGING_AGENT_NAME],\\n\\n**RE: [PROPERTY_ADDRESS] - Statutory Request for Information**\\n\\nI am writing to you in my capacity as a leaseholder at the above property. This letter constitutes a formal request under **Section 22(1) of the Landlord and Tenant Act 1985** (as amended) to inspect accounts, receipts, and other documents associated with the service charge for the period **1 January 2024 to 31 December 2024**.\\n\\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness and ensure they have been properly incurred in accordance with **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the item(s) listed below.\\n\\n### **Required Detailed Listings**\\n\\n1.  **Comprehensive Payroll and Staff Allocation Schedule** (Flagged Item: Wages incl. N.I)\\n\\n    We require a detailed breakdown of all personnel costs charged to the service charge account to verify that these costs relate specifically to this property and have been calculated accurately.\\n\\n    **Required schedule format and data points:**\\n    - Employee ID and Role\\n    - Pay Period and Gross Pay\\n    - Employer National Insurance and Pension contributions\\n    - Total Cost per employee\\n    - Site Allocation Percentage (%) and the specific Allocation Basis (e.g., hours worked on-site)\\n    - Final Allocated Amount charged to this property\\n\\n    **Rationale:** Personnel costs represent a significant portion of the management budget. We need to verify that the staff being charged for actually performed duties at this site, that the time was allocated correctly between different properties in your portfolio, and that the financial calculations for taxes and pensions are correct. This request aligns with **RICS Service Charge Residential Management Code (3rd Edition), Section 3.2**, regarding staffing transparency and service breakdown.\\n\\n### **Statutory Compliance**\\n\\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide these facilities for inspection within **21 days** of receipt of this notice. \\n\\nTo facilitate an efficient review, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to **[EMAIL_PLACEHOLDER]**. Providing these documents digitally will satisfy the requirement to afford me facilities for inspecting the documents and taking copies.\\n\\nPlease be aware that failure to comply with a request under Section 22 without reasonable excuse is a summary offence under **Section 25 of the Landlord and Tenant Act 1985**.\\n\\n### **Next Steps**\\n\\nPlease confirm receipt of this letter within 3 working days. If you require any clarification regarding the specific data points requested, please contact me within this same period to ensure the 21-day statutory deadline is met.\\n\\nI look forward to receiving the requested schedules shortly.\\n\\nYours faithfully,\\n\\n\\n\\n[LEASEHOLDER_NAME]",
            detailedListings: [
              {
                status: "uploaded",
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
                startDate: "2024-01-01",
                endDate: "2024-12-31",
                exampleFormat:
                  "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
              },
            ],
            auditEvidence: [
              {
                name: "Employment Contract",
                specificRequirement:
                  "Signed contract confirming job title, start date, and agreed gross salary and benefits package.",
                status: "uploaded",
                reason:
                  "Verify existence of the employee and rights/obligations regarding salary amount.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Full-Year Payroll Summary (P11)",
                specificRequirement:
                  "Cumulative payroll record for the 2024 period showing gross pay, Employer NI, and Employer Pension contributions for EMP-001.",
                status: "uploaded",
                reason:
                  "Verify the accuracy of the total amount charged to the service charge fund.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Employer NI and Pension Recalculation",
                specificRequirement:
                  "Independent calculation of Employer NI at 13.8% above the secondary threshold and pension contributions against the gross salary.",
                status: "uploaded",
                reason:
                  "Verify mathematical accuracy and compliance with UK statutory rates.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Bank Payment Proof (3 months)",
                specificRequirement:
                  "Redacted bank statements or BACS file showing the net salary payment to EMP-001 for March, June, and December 2024.",
                status: "pending_upload",
                reason:
                  "Verify occurrence of payment and that funds left the service charge bank account.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
            ],
            auditEvidenceRequestDocuments: [
              {
                evidence: [
                  "Employment Contract",
                  "Full-Year Payroll Summary (P11)",
                  "Employer NI and Pension Recalculation",
                  "Bank Payment Proof (3 months)",
                ],
                content:
                  "[LEASEHOLDER_NAME]\\n[LEASEHOLDER_ADDRESS]\\n[PROPERTY_ADDRESS]\\n\\n[DATE]\\n\\n[MANAGING_AGENT_NAME]\\n[MANAGING_AGENT_ADDRESS]\\n\\n**Sent via Email and Recorded Delivery**\\n\\nDear Sir/Madam,\\n\\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager (EMP-001)**\\n\\nI am writing to formally exercise my statutory right under Section 22(1) of the Landlord and Tenant Act 1985 to inspect documents relating to the service charges for the period 1 January 2024 to 31 December 2024.\\n\\nFollowing my review of the detailed payroll listing provided previously, I have selected a specific item for substantive testing to verify its accuracy and reasonableness. This request is necessary to ensure that the service charge fund is being managed in accordance with the terms of the lease and the RICS Service Charge Residential Management Code.\\n\\n**Sampled Item: Estate Manager (EMP-001)**  \\n**Amount: £61,452.00**\\n\\nTo verify the validity of this charge, I require the following supporting documentation:\\n\\na) **Employment Contract**\\n   - **Specific Requirement:** A signed contract (or redacted copy) confirming the job title, start date, and the agreed gross salary and benefits package for the individual identified as EMP-001.\\n   - **Purpose:** To verify that the employee exists and that the salary charged to the service charge account matches the legally binding agreement.\\n\\nb) **Full-Year Payroll Summary (P11)**\\n   - **Specific Requirement:** The cumulative payroll record for the 2024 period showing the total gross pay, Employer National Insurance (NI), and Employer Pension contributions specifically for EMP-001.\\n   - **Purpose:** To confirm that the total figure of £61,452.00 correctly reflects the actual costs incurred for this specific employee.\\n\\nc) **Employer NI and Pension Recalculation Data**\\n   - **Specific Requirement:** A breakdown of the calculations used to determine the Employer NI and Pension contributions for this staff member.\\n   - **Purpose:** To verify that statutory rates (such as the 13.8% NI threshold) have been applied correctly and that the service charge is not being overcharged through mathematical error.\\n\\nd) **Proof of Bank Payment (Sampling)**\\n   - **Specific Requirement:** Redacted bank statements or BACS confirmation files showing the net salary payments made to EMP-001 for the months of March, June, and December 2024.\\n   - **Purpose:** To confirm that the payments actually left the service charge bank account and reached the intended employee.\\n\\nThese documents will enable me to verify that the Estate Manager's costs are site-specific, mathematically accurate, and do not include any unauthorised corporate overheads, as per the RICS Service Charge Residential Management Code.\\n\\n**Statutory Compliance**\\n\\nIn accordance with Section 22(2) of the Landlord and Tenant Act 1985, you are required to make these documents available for inspection within 21 days of receipt of this request. Electronic copies in PDF format are acceptable and may be sent to [EMAIL_PLACEHOLDER].\\n\\nPlease be aware that failure to comply with a Section 22 request without reasonable excuse is a summary offence under Section 25 of the Landlord and Tenant Act 1985.\\n\\nI look forward to receiving your confirmation of receipt within 3 working days. If you require any clarification regarding the scope of this request, please contact me immediately.\\n\\nYours faithfully,\\n\\n[LEASEHOLDER_NAME]\\n[PROPERTY_ADDRESS]\\n\\ncc: [Freeholder/Residents' Management Company, if applicable]\\n\\n**Legal Reference Note:**\\n*Landlord and Tenant Act 1985, Section 22: \"The landlord shall... permit the tenant to inspect the accounts, receipts and other documents... and to take copies of or extracts from them.\"*\\n*RICS Service Charge Residential Management Code: Paragraph 12.2 (Staffing Costs and Allocation).*",
              },
            ],
            testingResults: [
              {
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                result: "inconclusive",
                evidencedAmount: 44264.2,
                discrepancy: 17187.8,
                discrepancyPercentage: 27.97,
                confidence: 75,
                evidenceReceived: [
                  "payroll_records",
                  "site_allocation_schedule",
                  "employment_contract",
                  "employer_ni_calculation",
                ],
                missingEvidence: ["Bank Payment Proof (3 months)"],
                testsPassed: [
                  "Existence: Employment contract (EMP-001) exists and defines base salary",
                  "Mathematical Accuracy: Site allocation schedule correctly calculates percentages for secondary staff",
                ],
                testsFailed: [],
                partialFindings: [
                  "Auditor recalculation indicates that Employer National Insurance has been charged as a flat 13.8% of gross salary without applying the statutory £9,100 secondary threshold.",
                  "Significant variance of £17,187.80 between claimed annual cost and contracted salary + NI for EMP-001.",
                ],
                redFlags: [
                  "Material discrepancy identified between the management's payroll schedule and the underlying employment contract terms.",
                  "Systemic miscalculation of Employer National Insurance.",
                ],
                overallConclusion:
                  "The audit of the Estate Manager's wages is currently inconclusive because bank payment records have not been provided. Our initial review found that the amount claimed (£61,452) is significantly higher than the employee's contract and taxes would suggest (£44,264.20). This potential overcharge of £17,187.80 stems from a mismatch between the payroll list and the contract, as well as an error in how National Insurance was calculated. We cannot confirm if these higher amounts were actually paid until we see the bank statements.",
                testingRound: 4,
                canConclude: false,
                isaReferences: [
                  "ISA (UK) 500 (Audit Evidence)",
                  "ISA (UK) 315 (Identifying and Assessing Risks of Material Misstatement)",
                  "ISA (UK) 240 (The Auditor's Responsibilities Relating to Fraud)",
                  "RICS Service Charge Residential Management Code",
                ],
              },
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSXFXQ2FhX2lNS2k2eE44UG9JTFlxUTA",
      },
    ],
  },
};
