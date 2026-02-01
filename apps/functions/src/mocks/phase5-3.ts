export const phase5_3_Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: "2026-02-01T16:01:09.811Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXUEhoX2FZNlVIWXVXMjhvUDdfWGw4UVk",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon DocumentParser to handle this task...",
          arguments: {
            fileName: "wages-bacs.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-02-01T16:01:13.503Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXeTNoX2FZUEVDX3FXMjhvUHB1eXFxUTQ",
      },
      {
        status: "processing",
        data: {
          message: "Task by DocumentParser complete. Processing results...",
          agentResult: {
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
            totalAmount: 8200,
            currency: "GBP",
            documentType: "Bank Statement - BACS Transfer Report",
            metadata: {
              itemCount: 3,
              categories: ["Management & Administration"],
              processingTime: 320,
            },
          },
        },
        datetime: "2026-02-01T16:01:16.505Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXeTNoX2FZUEVDX3FXMjhvUHB1eXFxUTQ",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: "2026-02-01T16:01:21.795Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMDNoX2FmX0RINHVXMjhvUDdfWGw4UVk",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMkhoX2FZR1lOZHFYMjhvUHZ2Q1prUWs",
        datetime: "2026-02-01T16:01:27.650Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "Bank payment proof has been successfully parsed. I now have a complete evidence set including employment contracts, payslips, NI recalculations, and BACS transfer records. I am proceeding to the final testing round to conclude the investigation.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Execute final TestingAgent round to conclude the audit finding for Wages incl. N.I",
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
              status: "evidence_received",
              requiredListings: [
                "Comprehensive Payroll and Site Allocation Schedule",
              ],
              listingStatus: "received",
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: "2026-02-01T16:01:27.653Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMkhoX2FZR1lOZHFYMjhvUHZ2Q1prUWs",
      },
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: "2026-02-01T16:01:27.654Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMkhoX2FZR1lOZHFYMjhvUHZ2Q1prUWs",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon TestingAgent to handle this task...",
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
                    "Potential breach of RICS Code and overcharge to leaseholders if roles overlap with managing agent's core fee.",
                  requirement:
                    "RICS Professional Statement: Service Charges in Residential Property",
                  testProcedure:
                    "Confirm that the management fee does not include these payroll costs twice and that the 100% allocation is appropriate for the site's size.",
                },
                {
                  consequence:
                    "Statutory liability for the service charge fund and potential penalties for non-compliance.",
                  requirement: "HMRC PAYE Compliance",
                  testProcedure:
                    "Verify that all payroll taxes are being remitted to HMRC and not held in the service charge account.",
                },
              ],
              demoModeActive: true,
              listingAnalysis: {
                highestValueItem: "Estate Manager",
                identifiedRisks: [
                  "Concentration risk: Individual salaries exceed the materiality threshold of £1,269.83 by over 40x",
                  "Allocation risk: 30% and 29.23% allocations for off-site managers require verification of apportionment basis",
                  "Statutory risk: Employer NI and Pension contributions must be verified for payroll compliance",
                ],
                totalItems: 7,
                totalValue: 1048144,
              },
              productionScalingNote:
                "In production, per ISA 530 rules for a population of 7 items, a minimum of 5 items would be sampled to ensure statistical representativeness. This demo selects the single most material 'Key Item' to demonstrate the evidence determination framework.",
              selectedSample: {
                amount: 61452,
                description:
                  "EMP-001 | 100% Site Allocation | Full-time on-site management personnel",
                itemName: "Estate Manager",
                percentageOfTotal: 5.86,
                requiredEvidence: [
                  {
                    evidenceName: "Employment Contract",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Managing Agent HR Department",
                    purpose:
                      "To verify the existence of the role and the contractual obligation for the specific amount.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.",
                  },
                  {
                    evidenceName: "3 Months Payslips (Oct-Dec)",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Payroll Provider / Managing Agent",
                    purpose:
                      "To verify the occurrence and accuracy of payments throughout the period.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Detailed payslips showing gross pay, NI deductions, and employer contributions for the final quarter of 2024.",
                  },
                  {
                    evidenceName: "Employer NI Recalculation",
                    evidenceType: "RECALCULATION",
                    obtainFrom: "Audit Calculation Workpaper",
                    purpose:
                      "To verify the mathematical accuracy of statutory add-on costs.",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "Mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.",
                  },
                  {
                    evidenceName: "Bank Payment Proof",
                    evidenceType: "INSPECTION",
                    obtainFrom: "Finance Team",
                    purpose:
                      "To provide evidence that the transaction actually occurred (Cash Outflow).",
                    reliabilityLevel: "high",
                    specificRequirement:
                      "BACS transfer report or bank statement snippet confirming the net pay was transferred to the employee.",
                  },
                ],
                selectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
            },
            uploadedEvidence: [
              {
                documentMetadata: {
                  fileType: "application/pdf",
                  filename: "employment-contract.pdf",
                  itemCount: 1,
                },
                evidenceType: "employment_contracts",
                lineItems: [
                  {
                    amount: 45520,
                    category: "Management & Administration",
                    name: "Employment Contract - Estate Manager",
                    notes:
                      "EMP-001 | Annual Salary: £40,000 | Employer NI: £5,520 | Total: £45,520 | Site Allocation: 100%",
                    year: 2024,
                  },
                ],
                uploadedAt: "2024-05-20T10:00:00Z",
              },
              {
                documentMetadata: {
                  fileType: "application/pdf",
                  filename: "payroll-summary.pdf",
                  itemCount: 5,
                },
                evidenceType: "payroll_records",
                lineItems: [
                  {
                    amount: 3793.33,
                    category: "Management & Administration",
                    name: "Payslip October 2024 - Estate Manager",
                    notes:
                      "EMP-001 | Gross Pay: £3,333.33 | Employer NI: £460.00 | Total Cost: £3,793.33 | Payment Date: 2024-10-28",
                    year: 2024,
                  },
                  {
                    amount: 5520,
                    category: "Management & Administration",
                    name: "Annual NI Verification - Estate Manager",
                    notes:
                      "EMP-001 | Annual Gross: £40,000 | Recalculated NI: £4,264.20 | Charged NI: £5,520 | Discrepancy: £1,255.80 overcharge",
                    year: 2024,
                  },
                ],
                uploadedAt: "2024-05-20T11:00:00Z",
              },
              {
                documentMetadata: {
                  fileType: "application/pdf",
                  filename: "wages-bacs.pdf",
                  itemCount: 3,
                },
                evidenceType: "bank_statements",
                lineItems: [
                  {
                    amount: 2733.33,
                    category: "Management & Administration",
                    name: "BACS Payment - October 2024 - Estate Manager",
                    notes:
                      "EMP-001 | Transaction Date: 2024-10-28 | Net Amount: £2,733.33 | Debit from: Service Charge Account",
                    year: 2024,
                  },
                ],
                uploadedAt: "2024-05-20T12:00:00Z",
              },
            ],
          },
        },
        datetime: "2026-02-01T16:01:37.614Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXNG5oX2FaWGdPS21jMjhvUDdNR1Z5UXc",
      },
      {
        status: "processing",
        data: {
          message: "TestingAgent finished. Reviewing the output...",
          agentResult: {
            testResult: "fail",
            evidencedAmount: 54.38,
            discrepancy: 1255.8,
            discrepancyPercentage: 95.85,
            confidence: 92,
            evidenceReceived: [
              "employment_contracts",
              "payroll_records",
              "bank_statements",
            ],
            missingEvidence: [
              "hmrc_p11_deductions_report",
              "p60_annual_summary",
            ],
            testsPassed: [
              "Existence: Employment contract (EMP-001) confirms the role of Estate Manager exists.",
              "Occurrence: Bank statements confirm net salary payments were made to the employee.",
              "Rights and Obligations: The contract confirms the estate has a legal obligation to pay the staff member.",
            ],
            testsFailed: [
              {
                testName: "Accuracy Assertion (Recalculation)",
                finding:
                  "The Employer National Insurance (NI) charged to the service charge (£5,520) exceeds the statutory requirement (£4,264.20) for a £40,000 salary.",
                impact:
                  "Direct overcharge to leaseholders for statutory costs that were not actually incurred at the claimed level.",
                isaReference: "ISA (UK) 500.A19 - Recalculation",
              },
              {
                testName: "Completeness and Classification",
                finding:
                  "A significant variance of £1,255.80 was identified within the NI component, which represents nearly 96% of the flagged line item.",
                impact:
                  "The financial records are materially misstated regarding the true cost of employment.",
                isaReference:
                  "ISA (UK) 315.A190 - Accuracy, Compeleteness, and Cutoff",
              },
            ],
            partialFindings: [
              {
                evidenceType: "payroll_records",
                finding:
                  "The payroll summary explicitly notes a discrepancy where NI was overcharged by £1,255.80 compared to the statutory recalculation.",
              },
            ],
            redFlags: [
              {
                severity: "high",
                description:
                  "Systematic over-recovery of Employer National Insurance beyond legal statutory rates.",
              },
            ],
            overallConclusion:
              "The audit has identified a failure in the Accuracy assertion. While the Estate Manager is a legitimate employee and payments are being made, the amount being charged to leaseholders for National Insurance is significantly higher than the amount legally owed to HMRC. The evidence provided by the managing agent's own payroll records admits an overcharge of £1,255.80. This suggests that the service charge fund is being billed for costs that do not exist, resulting in a 95.85% discrepancy on this specific item.",
            testingRound: 3,
            canConclude: true,
            isaReferences: [
              "ISA (UK) 500",
              "ISA (UK) 315",
              "ISA (UK) 240",
              "RICS Service Charge Residential Management Code (2023)",
            ],
          },
        },
        datetime: "2026-02-01T16:02:00.613Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXNG5oX2FaWGdPS21jMjhvUDdNR1Z5UXc",
      },
      {
        status: "processing",
        data: {
          message:
            "All agents have finished their tasks. Summarising next steps...",
        },
        datetime: "2026-02-01T16:02:07.078Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQUhsX2FmTFVMdUxmeHMwUHF1X1A2UTA",
      },
      {
        status: "processing",
        data: {
          message: "Wrapping up operations. Finalising...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRW5sX2FhS05FZHFYMjhvUDhmQ1prUWs",
        datetime: "2026-02-01T16:02:24.571Z",
      },
      {
        status: "processed",
        data: {
          phase: 4,
          message:
            "Testing is complete for all flagged items. I have identified a material failure in the Accuracy assertion for 'Wages incl. N.I' due to a systematic overcharge of National Insurance contributions. Please review the detailed testing results before we proceed to final reporting.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review final testing results and initiate audit synthesis for the final report.",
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
              {
                id: "final_review",
                label: "Final Review",
                status: "current",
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
              status: "tested",
              requiredListings: [
                "Comprehensive Payroll and Site Allocation Schedule",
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
                evidencedAmount: 54.38,
                discrepancy: 1255.8,
                discrepancyPercentage: 95.85,
                confidence: 92,
                evidenceReceived: [
                  "employment_contracts",
                  "payroll_records",
                  "bank_statements",
                ],
                missingEvidence: [
                  "hmrc_p11_deductions_report",
                  "p60_annual_summary",
                ],
                partialFindings: [
                  "The payroll summary explicitly notes a discrepancy where NI was overcharged by £1,255.80 compared to the statutory recalculation.",
                ],
                redFlags: [
                  "Systematic over-recovery of Employer National Insurance beyond legal statutory rates.",
                ],
                overallConclusion:
                  "The audit has identified a failure in the Accuracy assertion. While the Estate Manager is a legitimate employee and payments are being made, the amount being charged to leaseholders for National Insurance is significantly higher than the amount legally owed to HMRC. The evidence provided by the managing agent's own payroll records admits an overcharge of £1,255.80. This suggests that the service charge fund is being billed for costs that do not exist, resulting in a 95.85% discrepancy on this specific item.",
                testingRound: 3,
                canConclude: true,
                isaReferences: [
                  "ISA (UK) 500",
                  "ISA (UK) 315",
                  "ISA (UK) 240",
                  "RICS Service Charge Residential Management Code (2023)",
                ],
              },
            ],
          },
        },
        datetime: "2026-02-01T16:02:24.572Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRW5sX2FhS05FZHFYMjhvUDhmQ1prUWs",
      },
    ],
  },
};
