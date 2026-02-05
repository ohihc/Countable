export const phase5_2_Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: { message: "Evaluating current state to plan the next move..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSXFXQ2FhX2lNS2k2eE44UG9JTFlxUTA",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon DocumentParser to handle this task...",
          arguments: {
            fileName: "wages-bacs.pdf",
            fileSize: 524288,
            fileType: "application/pdf",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXT3FpQ2FlNzRHTS0xeE44UHdzLVdzUTA",
      },
      {
        status: "processing",
        data: {
          message: "DocumentParser finished. Reviewing the output...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Estate Manager Name - SALARY OCT24",
                amount: 2733.33,
                category: "Management",
                year: 2024,
                notes: "BACS Payment Reference: SALARY OCT24",
              },
              {
                name: "Estate Manager Name - SALARY NOV24",
                amount: 2733.33,
                category: "Management",
                year: 2024,
                notes: "BACS Payment Reference: SALARY NOV24",
              },
              {
                name: "Estate Manager Name - SALARY DEC24",
                amount: 2733.34,
                category: "Management",
                year: 2024,
                notes: "BACS Payment Reference: SALARY DEC24",
              },
            ],
            totalAmount: 8200,
            currency: "GBP",
            documentType: "Bank Statement - BACS Transfer Report (Q4 2024)",
            metadata: {
              itemCount: 3,
              categories: ["Management"],
              employeeId: "EMP-001",
              employeeName: "Estate Manager Name",
              periodStart: "2024-10-01",
              periodEnd: "2024-12-31",
              documentComponents: ["BACS Transfer Report"],
              evidenceTypes: ["bank_statement", "payroll_records"],
              note: "The document confirms three separate salary payments to an Estate Manager, totaling £8,200.00 for the final quarter of 2024.",
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXT3FpQ2FlNzRHTS0xeE44UHdzLVdzUTA",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXVktpQ2FkWDdCdTdldmRJUGpmSFZ1QTA",
      },
      {
        status: "processing",
        data: { message: "Execution done. Completing the process..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXV2FpQ2FhX1NCWjdleHMwUC00Q1Q4QXc",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "The final piece of evidence, 'wages-bacs.pdf', has been processed. I am now automatically continuing to the Testing Agent to reconcile the bank payments with the payroll records and conclude the investigation of 'Wages incl. N.I'.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Complete substantive testing and move to final review.",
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
              listingStatus: "received",
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXV2FpQ2FhX1NCWjdleHMwUC00Q1Q4QXc",
      },
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXV2FpQ2FhX1NCWjdleHMwUC00Q1Q4QXc",
      },
      {
        status: "processing",
        data: {
          message: "Initiating TestingAgent for the next phase...",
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
                    amount: 44264.2,
                    category:
                      "Management, Corrected Total Annual Cost (Audit Re-calculation)",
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
              {
                evidenceType: "Bank Statement - BACS Transfer Report (Q4 2024)",
                lineItems: [
                  {
                    amount: 2733.33,
                    category: "Management",
                    name: "Estate Manager Name - SALARY OCT24",
                    year: 2024,
                  },
                  {
                    amount: 2733.33,
                    category: "Management",
                    name: "Estate Manager Name - SALARY NOV24",
                    year: 2024,
                  },
                  {
                    amount: 2733.34,
                    category: "Management",
                    name: "Estate Manager Name - SALARY DEC24",
                    year: 2024,
                  },
                ],
                metadata: {
                  employeeId: "EMP-001",
                  employeeName: "Estate Manager Name",
                  evidenceTypes: ["bank_statement"],
                  itemCount: 3,
                },
                uploadedAt: "2024-05-22T12:00:00Z",
              },
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXWXFpQ2FiSG9HYWljMjhvUHJiYUl3QVU",
      },
      {
        status: "processing",
        data: {
          message: "TestingAgent finished. Reviewing the output...",
          agentResult: {
            testResult: "fail",
            evidencedAmount: 44264.2,
            discrepancy: 17187.8,
            discrepancyPercentage: 27.97,
            confidence: 92,
            evidenceReceived: [
              "payroll_records",
              "site_allocation_schedule",
              "employment_contract",
              "employer_ni_calculation",
              "bank_statement",
            ],
            missingEvidence: [],
            testsPassed: [
              "Existence Check: Employment contract and bank BACS transfers confirm the Estate Manager is a valid employee.",
              "Occurrence Check: Bank statement payments confirm salary left the service charge account during Q4 2024.",
              "Employee Dedication: Site allocation schedule confirms 100% assignment to this property.",
            ],
            testsFailed: [
              {
                testName: "Accuracy Assertion - Recalculation",
                finding:
                  "The total cost charged to the service charge (£61,452.00) exceeds the evidenced contractual costs. The contract shows a gross salary of £40,000.00, and the recalculated Employer NI is £4,264.20, totaling £44,264.20. There is an unexplained variance of £17,187.80.",
                impact:
                  "Leaseholders are being overcharged by £17,187.80, representing a 27.97% inflation over the evidenced payroll costs.",
                isaReference: "ISA (UK) 315.A190",
              },
              {
                testName: "Rights and Obligations - Contractual Alignment",
                finding:
                  "The managing agent has failed to demonstrate a legal obligation for the service charge to pay £61,452.00 when the signed employment contract only stipulates a £40,000.00 gross salary.",
                impact:
                  "Unauthorized expenditure from the service charge fund.",
                isaReference: "ISA (UK) 315.A190",
              },
            ],
            redFlags: [
              {
                severity: "high",
                description:
                  "Material discrepancy of 27.97% between contractual salary costs and the amount actually billed to the service charge account.",
              },
              {
                severity: "medium",
                description:
                  "Potential inclusion of corporate overheads or management fees disguised within the 'Wages' line item, which would breach RICS Service Charge Code requirements for transparency.",
              },
            ],
            overallConclusion:
              "The audit of the Estate Manager's wages has resulted in a failure. While the employee's existence is confirmed by a contract and bank payments, the amount charged to your service charge account (£61,452) is significantly higher than the evidenced salary and national insurance (£44,264). This means there is an unexplained surplus of £17,187.80 being taken from your funds. This often happens if a managing agent adds 'hidden' admin fees or employer costs that aren't part of the actual salary. We recommend challenging the managing agent to refund this difference or provide evidence of where this extra £17k was spent.",
            testingRound: 5,
            canConclude: true,
            isaReferences: [
              "ISA (UK) 500 - Audit Evidence",
              "ISA (UK) 315 - Identifying and Assessing the Risks of Material Misstatement",
              "RICS Service Charge Residential Management Code (2023) - Section 4.5",
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXWXFpQ2FiSG9HYWljMjhvUHJiYUl3QVU",
      },
      {
        status: "processing",
        data: { message: "Workflow execution finished. Preparing summary..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXZ3FpQ2Fhcm5COWVmdmRJUHg0eVlvUWM",
      },
      {
        status: "processing",
        data: { message: "Execution done. Completing the process..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tpQ2FaaUVNdm45eE44UC01UFkwUVk",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 4,
          message:
            "The investigation of 'Wages incl. N.I' is now complete. The testing confirms a significant overcharge of £17,187.80 (27.97%) for the Estate Manager role. I have documented the discrepancies between the payroll records and the signed employment contract, as well as the miscalculation of National Insurance. Please review these findings before we finalize the audit report.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review testing results and proceed to final reporting.",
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
                status: "completed",
              },
              { id: "final_review", label: "Final Review", status: "current" },
              { id: "completion", label: "Completion", status: "pending" },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "tested",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              listingStatus: "received",
              testResult: "Fail",
            },
          ],
          uiComponent: "testing_results_review",
          uiComponentData: {
            testingResults: [
              {
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                result: "fail",
                evidencedAmount: 44264.2,
                discrepancy: 17187.8,
                discrepancyPercentage: 27.97,
                confidence: 92,
                evidenceReceived: [
                  "payroll_records",
                  "site_allocation_schedule",
                  "employment_contract",
                  "employer_ni_calculation",
                  "bank_statement",
                ],
                missingEvidence: [],
                testsPassed: [
                  "Existence Check: Employment contract and bank BACS transfers confirm the Estate Manager is a valid employee.",
                  "Occurrence Check: Bank statement payments confirm salary left the service charge account during Q4 2024.",
                  "Employee Dedication: Site allocation schedule confirms 100% assignment to this property.",
                ],
                testsFailed: [
                  "Accuracy Assertion - Recalculation",
                  "Rights and Obligations - Contractual Alignment",
                ],
                redFlags: [
                  "Material discrepancy of 27.97% between contractual salary costs and the amount actually billed to the service charge account.",
                  "Potential inclusion of corporate overheads or management fees disguised within the 'Wages' line item.",
                ],
                overallConclusion:
                  "The audit of the Estate Manager's wages has resulted in a failure. While the employee's existence is confirmed by a contract and bank payments, the amount charged to your service charge account (£61,452) is significantly higher than the evidenced salary and national insurance (£44,264). This means there is an unexplained surplus of £17,187.80 being taken from your funds. This often happens if a managing agent adds 'hidden' admin fees or employer costs that aren't part of the actual salary. We recommend challenging the managing agent to refund this difference or provide evidence of where this extra £17k was spent.",
                testingRound: 5,
                canConclude: true,
                isaReferences: [
                  "ISA (UK) 500 - Audit Evidence",
                  "ISA (UK) 315 - Identifying and Assessing the Risks of Material Misstatement",
                  "RICS Service Charge Residential Management Code (2023) - Section 4.5",
                ],
              },
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tpQ2FaaUVNdm45eE44UC01UFkwUVk",
      },
    ],
  },
};
