export const phase5_2_Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: "2026-02-01T15:57:34.192Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQ25kX2FlWHFFNUtJdmRJUHo3dVMwQXc",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon DocumentParser to handle this task...",
          arguments: {
            fileName: "payroll-summary.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-02-01T15:57:38.755Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXODNkX2FjYXhPS0t2eE44UHFZUG84QVU",
      },
      {
        status: "processing",
        data: {
          message: "DocumentParser finished. Reviewing the output...",
          agentResult: {
            success: true,
            lineItems: [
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
              {
                name: "Annual NI Verification - Estate Manager",
                amount: 5520,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-001 | EMPLOYER NI RECALCULATION WORKSHEET | Employee: John Smith | Tax Year: 2024/25 | Annual Gross Salary: £40,000 | NI Category: A (Standard Rate) | Secondary Threshold (2024/25): £9,100 per annum | Earnings Subject to NI: £30,900 (£40,000 - £9,100) | Employer NI Rate: 13.8% | CALCULATION: £30,900 × 13.8% = £4,264.20 | Monthly Employer NI (Calculated): £355.35 | Monthly Employer NI (Per Payslip): £460.00 | Annual NI (Per Payslips): £5,520 (£460 × 12) | Annual NI (Recalculated): £4,264.20 | DISCREPANCY IDENTIFIED: £1,255.80 annual difference | Payslip NI appears inflated vs HM Revenue & Customs calculation | Verified by: Payroll Accountant | Date: 2024-12-31",
              },
              {
                name: "Annual Payroll Summary - Estate Manager",
                amount: 45520,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-001 | ANNUAL SUMMARY | Employee: John Smith | Total Months: 12 | Average Monthly Gross: £3,333.33 | Annual Gross Salary: £40,000 | Average Monthly Employer NI: £460.00 | Annual Employer NI (per payslips): £5,520 | Total Annual Employment Cost (per payslips): £45,520 | CROSS-CHECK with NI Calculation: Calculated NI should be £4,264.20, not £5,520 | Verified Total Cost (Corrected): £44,264.20 | Source: Q4 2024 Payslips + NI Recalculation Worksheet",
              },
            ],
            totalAmount: 62900,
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
          },
        },
        datetime: "2026-02-01T15:57:41.756Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXODNkX2FjYXhPS0t2eE44UHFZUG84QVU",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: "2026-02-01T15:57:47.766Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXX1hkX2FjYXNGdG00dmRJUDk3YnVpQXc",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQW5oX2FhblBILVRBMjhvUHBZQ3YtUU0",
        datetime: "2026-02-01T15:57:53.016Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "The payroll records and National Insurance recalculation worksheet have been parsed. I am now proceeding to run the final audit tests to reconcile these findings against the service charge statement.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Execute final TestingAgent round with newly provided payroll and NI evidence.",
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
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: "2026-02-01T15:57:53.019Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQW5oX2FhblBILVRBMjhvUHBZQ3YtUU0",
      },
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: "2026-02-01T15:57:53.020Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQW5oX2FhblBILVRBMjhvUHBZQ3YtUU0",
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
                      "EMP-001 | Contract Date: 2023-11-15 | Employee Name: John Smith | Role: Estate Manager | Annual Salary: £40,000 | Employer NI: £5,520 | Total: £45,520 | Site Allocation: 100%",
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
                    amount: 3793.33,
                    category: "Management & Administration",
                    name: "Payslip November 2024 - Estate Manager",
                    notes:
                      "EMP-001 | Gross Pay: £3,333.33 | Employer NI: £460.00 | Total Cost: £3,793.33 | Payment Date: 2024-11-28",
                    year: 2024,
                  },
                  {
                    amount: 3793.34,
                    category: "Management & Administration",
                    name: "Payslip December 2024 - Estate Manager",
                    notes:
                      "EMP-001 | Gross Pay: £3,333.34 | Employer NI: £460.00 | Total Cost: £3,793.34 | Payment Date: 2024-12-28",
                    year: 2024,
                  },
                  {
                    amount: 5520,
                    category: "Management & Administration",
                    name: "Annual NI Verification - Estate Manager",
                    notes:
                      "EMP-001 | Annual Gross: £40,000 | Recalculated NI (13.8% > £9,100): £4,264.20 | Charged NI: £5,520 | Discrepancy: £1,255.80 overcharge",
                    year: 2024,
                  },
                ],
                uploadedAt: "2024-05-20T11:00:00Z",
              },
            ],
          },
        },
        datetime: "2026-02-01T15:58:03.708Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXREhoX2FaVHNNcW54eHMwUDE5dXU4QTA",
      },
      {
        status: "processing",
        data: {
          message: "TestingAgent has completed. Analysing the results...",
          agentResult: {
            testResult: "inconclusive",
            evidencedAmount: 54.38,
            discrepancy: 1255.8,
            discrepancyPercentage: 95.85,
            confidence: 65,
            evidenceReceived: ["employment_contracts", "payroll_records"],
            missingEvidence: ["bank_statements", "HMRC_PAYE_records"],
            testsPassed: [
              "Existence: Employment contract for Estate Manager (EMP-001) is present and signed.",
              "Accuracy: Gross monthly salary of £3,333.33 in payroll records reconciles with the £40,000 annual contractual salary.",
            ],
            testsFailed: [],
            partialFindings: [
              {
                evidenceType: "payroll_records",
                finding:
                  "Internal audit notes within the payroll records indicate a potential National Insurance (NI) overcharge. The NI appears to have been calculated as a flat 13.8% of gross salary (£5,520) rather than accounting for the statutory secondary threshold of £9,100, which results in a correct figure of £4,264.20.",
              },
              {
                evidenceType: "employment_contracts",
                finding:
                  "The contract confirms a 100% site allocation, but without bank statements, we cannot verify if the service charge fund actually paid this amount or if it was settled by the managing agent's corporate account.",
              },
            ],
            redFlags: [
              {
                severity: "medium",
                description:
                  "Calculation discrepancy detected in Employer NI contributions suggests a potential over-recovery from leaseholders of £1,255.80.",
              },
            ],
            overallConclusion:
              "Testing is currently inconclusive because we have only received two out of the three required evidence types for employment costs. While we have verified that a contract exists and the monthly salary matches the contract, we have identified a significant error in how National Insurance was calculated. It appears the property manager failed to apply the tax-free threshold, resulting in a potential overcharge of £1,255.80 to the service charge account. We require bank statements and HMRC records to confirm if these incorrect amounts were actually paid out before we can issue a final Fail result.",
            testingRound: 2,
            canConclude: false,
            isaReferences: [
              "ISA (UK) 500",
              "ISA (UK) 315",
              "RICS Service Charge Residential Management Code (2023) Section 4.1",
            ],
          },
        },
        datetime: "2026-02-01T15:58:23.123Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXREhoX2FaVHNNcW54eHMwUDE5dXU4QTA",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: "2026-02-01T15:58:29.719Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXSm5oX2FaSE9QSUhZdmRJUHU3dndpUXM",
      },
      {
        status: "processing",
        data: {
          message: "Execution done. Completing the process...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXUEhoX2FZNlVIWXVXMjhvUDdfWGw4UVk",
        datetime: "2026-02-01T15:58:50.971Z",
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "Testing Round 2 is complete. I have successfully reconciled the gross salary against the employment contract, but a significant discrepancy has been identified in the National Insurance (NI) calculation. It appears the statutory tax-free threshold was not applied, leading to a potential overcharge of £1,255.80 for this single role.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload bank statement snippets or payment proofs to confirm the actual cash outflow and finalize the audit finding.",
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
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\nBy Post and Email: [EMAIL_PLACEHOLDER]\n\nFrom:\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\nProperty: [PROPERTY_ADDRESS]\n\n**SUBJECT: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to formally exercise my statutory right under **Section 22(1) of the Landlord and Tenant Act 1985** to inspect accounts, receipts, and other documents relating to the service charges for the period ending 2024.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness under **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the items listed below to ensure costs have been correctly incurred and allocated to the property.\n\n1. **Comprehensive Payroll and Site Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\nA detailed breakdown is required to verify that these personnel charges are reasonable and comply with the lease obligations. This request is made in accordance with **RICS Service Charge Residential Management Code (2023) Section 3.4**, which mandates transparency regarding staffing costs and their recovery.\n\n**Required schedule format:**\n- **EmployeeID**: To identify individual staff roles and ensure consistency.\n- **Period**: To confirm the costs relate to the 2023-2024 financial period.\n- **Basic Pay, Employer NI, and Pension**: To verify the components of the gross charge and statutory compliance.\n- **Site Allocation %**: To explain how the cost is shared between this property and other managed sites.\n- **Amount Charged to SC**: To confirm the final figure matches the accounts.\n\n**Rationale:** \nPersonnel costs are a significant expenditure. This schedule is necessary to verify the mathematical accuracy of National Insurance and pension calculations, and to confirm that the percentage of staff time allocated to this property is fair and reflects actual service delivery.\n\n--- \n\n**Compliance with Statutory Deadlines**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to comply with this request within 21 days. To facilitate this process, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to [EMAIL_PLACEHOLDER].\n\nPlease be advised that under **Section 25 of the Landlord and Tenant Act 1985**, failure to comply with a Section 22 request without reasonable excuse is a summary offence.\n\nIf you require any clarification regarding the specific data points requested, please contact me within 3 working days. Otherwise, I look forward to receiving the requested documentation by [DATE + 21 DAYS].\n\nPlease confirm receipt of this letter within 3 working days.\n\nYours faithfully,\n\n\n[LEASEHOLDER_NAME]\nLeaseholder, [PROPERTY_ADDRESS]",
            detailedListings: [
              {
                status: "uploaded",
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
            auditEvidence: [
              {
                name: "Employment Contract",
                specificRequirement:
                  "Signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.",
                status: "uploaded",
                reason:
                  "Verify the existence of the role and the contractual obligation for the specific amount.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "3 Months Payslips (Oct-Dec)",
                specificRequirement:
                  "Detailed payslips showing gross pay, NI deductions, and employer contributions for the final quarter of 2024.",
                status: "uploaded",
                reason:
                  "Verify the occurrence and accuracy of payments throughout the period.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "Employer NI Recalculation",
                specificRequirement:
                  "Mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.",
                status: "uploaded",
                reason:
                  "Verify the mathematical accuracy of statutory add-on costs.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "Bank Payment Proof",
                specificRequirement:
                  "BACS transfer report or bank statement snippet confirming the net pay was transferred to the employee.",
                status: "pending_upload",
                reason:
                  "Provide evidence that the transaction actually occurred (Cash Outflow).",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
            ],
            auditEvidenceRequestDocuments: [
              {
                evidence: [
                  "Employment Contract",
                  "3 Months Payslips (Oct-Dec)",
                  "Employer NI Recalculation",
                  "Bank Payment Proof",
                ],
                content:
                  "[DATE]\n\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to request supporting documentation for a specific service charge item to complete substantive audit testing. This request follows my review of the Estate Manager detailed schedule provided for the 2024 service charge period.\n\nThis request is made pursuant to my statutory rights under **Section 22(1) of the Landlord and Tenant Act 1985**, which entitles a tenant to inspect the accounts, receipts, and other documents relevant to the service charges for their property.\n\n**Sampled Item: Estate Manager** (Amount: £61,452.00)\n\nFollowing my review of the detailed schedule, I have selected this item for substantive testing to verify its existence, accuracy, and reasonableness. This item is significantly above the materiality threshold and represents a major expenditure for the service charge fund. I require the following supporting documents:\n\na) **Employment Contract**\n   - **Specific requirement:** A copy of the signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.\n   - **Purpose:** To verify that the role exists and that there is a formal contractual obligation to pay the specific amount charged to the fund.\n\nb) **3 Months Payslips (October - December 2024)**\n   - **Specific requirement:** Detailed payslips showing gross pay, National Insurance (NI) deductions, and employer contributions for the final quarter of 2024.\n   - **Purpose:** To confirm that payments occurred regularly and that the amounts recorded match the actual payroll outputs.\n\nc) **Employer NI Recalculation**\n   - **Specific requirement:** Documentary evidence or a breakdown of the mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.\n   - **Purpose:** To ensure the mathematical accuracy of statutory add-on costs charged to leaseholders.\n\nd) **Bank Payment Proof**\n   - **Specific requirement:** A BACS transfer report or bank statement snippet confirming the net pay was transferred from the service charge account to the employee.\n   - **Purpose:** To provide evidence that the transaction actually occurred and the cash has left the service charge fund for the intended purpose.\n\nThese documents will enable verification of the existence of the staff member, the accuracy of the payroll calculations, and compliance with the **RICS Professional Statement: Service Charges in Residential Property**, specifically ensuring that these costs do not overlap with the core management fee.\n\nUnder **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide facilities for the inspection of these documents within 21 days of receipt of this notice. Electronic copies in PDF format are acceptable and may be sent to [EMAIL PLACEHOLDER].\n\nPlease note that under **Section 25** of the same Act, failure to comply with a Section 22 request without reasonable excuse is a summary offence. This request follows my previous request for detailed listings and is necessary to ensure transparency in the management of the service charge fund.\n\nIf you require any clarification regarding this request, please contact me within 3 working days. Otherwise, I look forward to receiving the documentation by [DATE + 21 DAYS]. Please confirm receipt of this letter within 3 working days.\n\nYours sincerely,\n\n[LEASEHOLDER_NAME]",
              },
            ],
            testingResults: [
              {
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                result: "inconclusive",
                evidencedAmount: 54.38,
                discrepancy: 1255.8,
                discrepancyPercentage: 95.85,
                confidence: 65,
                evidenceReceived: ["employment_contracts", "payroll_records"],
                missingEvidence: ["bank_statements", "HMRC_PAYE_records"],
                partialFindings: [
                  "Internal audit notes within the payroll records indicate a potential National Insurance (NI) overcharge. The NI appears to have been calculated as a flat 13.8% of gross salary (£5,520) rather than accounting for the statutory secondary threshold of £9,100, which results in a correct figure of £4,264.20.",
                  "The contract confirms a 100% site allocation, but without bank statements, we cannot verify if the service charge fund actually paid this amount or if it was settled by the managing agent's corporate account.",
                ],
                redFlags: [
                  "Calculation discrepancy detected in Employer NI contributions suggests a potential over-recovery from leaseholders of £1,255.80.",
                ],
                overallConclusion:
                  "Testing is currently inconclusive because we have only received two out of the three required evidence types for employment costs. While we have verified that a contract exists and the monthly salary matches the contract, we have identified a significant error in how National Insurance was calculated. It appears the property manager failed to apply the tax-free threshold, resulting in a potential overcharge of £1,255.80 to the service charge account. We require bank statements and HMRC records to confirm if these incorrect amounts were actually paid out before we can issue a final Fail result.",
                testingRound: 2,
                canConclude: false,
                isaReferences: [
                  "ISA (UK) 500",
                  "ISA (UK) 315",
                  "RICS Service Charge Residential Management Code (2023) Section 4.1",
                ],
              },
            ],
          },
        },
        datetime: "2026-02-01T15:58:50.972Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXUEhoX2FZNlVIWXVXMjhvUDdfWGw4UVk",
      },
    ],
  },
};
