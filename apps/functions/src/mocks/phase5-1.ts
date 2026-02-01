export const phase5_1_Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: "2026-02-01T15:52:42.557Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRzNSX2FjMk5GTnFYMjhvUDhmQ1prUWs",
      },
      {
        status: "processing",
        data: {
          message: "Initiating DocumentParser for the next phase...",
          arguments: {
            fileName: "employment-contract.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-02-01T15:52:46.352Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXejNaX2FmYkxLZHZOeE44UGh1R2swUTg",
      },
      {
        status: "processing",
        data: {
          message: "DocumentParser has completed. Analysing the results...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Employment Contract - Estate Manager",
                amount: 45520,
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
          },
        },
        datetime: "2026-02-01T15:52:49.354Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXejNaX2FmYkxLZHZOeE44UGh1R2swUTg",
      },
      {
        status: "processing",
        data: {
          message: "All tasks completed. Compiling the path forward...",
        },
        datetime: "2026-02-01T15:52:54.734Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMkhaX2FiamtGUEwtdmRJUGplUHY4QXc",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXM1haX2FhN1FCdm4teE44UHNfRHk2QTg",
        datetime: "2026-02-01T15:52:59.699Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "The employment contract for the Estate Manager has been parsed. I have detected a potential discrepancy between the contracted salary (£40,000) and the amount reported in the service charge listing (£54,000). I will now proceed to verify this finding through formal testing.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Execute audit testing for the Estate Manager sample to validate the financial discrepancy.",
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
        datetime: "2026-02-01T15:52:59.703Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXM1haX2FhN1FCdm4teE44UHNfRHk2QTg",
      },
      {
        status: "processing",
        data: {
          message: "Evaluating current state to plan the next move...",
        },
        datetime: "2026-02-01T15:52:59.703Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXM1haX2FhN1FCdm4teE44UHNfRHk2QTg",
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
                      "EMP-001 | Contract Date: 2023-11-15 | Employee Name: John Smith | Role: Estate Manager | Contract Term: Permanent | Annual Salary: £40,000 | Employer NI (13.8%): £5,520 | Total Employment Cost: £45,520 | Site Allocation: 100% (Clause 3.2: Employee shall work exclusively at 800-unit residential estate) | Start Date: 2024-01-01 | Signed: Employee & Managing Agent",
                    year: 2024,
                  },
                ],
                uploadedAt: "2024-05-20T10:00:00Z",
              },
            ],
          },
        },
        datetime: "2026-02-01T15:53:07.675Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXNVhaX2FiR2dBN2V0MjhvUHBNalQ2UVU",
      },
      {
        status: "processing",
        data: {
          message: "Task by TestingAgent complete. Processing results...",
          agentResult: {
            testResult: "inconclusive",
            evidencedAmount: 0,
            discrepancy: 1310.18,
            discrepancyPercentage: 100,
            confidence: 40,
            evidenceReceived: ["employment_contracts"],
            missingEvidence: [
              "payroll_records",
              "bank_statements",
              "hmrc_p32_reports",
            ],
            testsPassed: [
              "Existence Check: Employment contract for Estate Manager (EMP-001) is present and signed.",
            ],
            testsFailed: [],
            partialFindings: [
              {
                evidenceType: "employment_contracts",
                finding:
                  "The provided contract for John Smith shows an annual cost of £45,520 (£40,000 base + £5,520 NI). The current claim being tested is for £1,310.18. It is not currently possible to reconcile how the £1,310.18 figure is derived from the £45,520 annual cost without payroll records.",
              },
            ],
            redFlags: [],
            overallConclusion:
              "We have reviewed the employment contract for the Estate Manager, but we cannot confirm the specific charge of £1,310.18 at this stage. This is Round 1 of the audit, and we only have the contract. To verify that this amount is accurate and was actually paid, we require the payroll records (payslips) and bank statements showing the payments leaving the service charge account. Until then, we cannot determine if this charge is correct.",
            testingRound: 1,
            canConclude: false,
            isaReferences: [
              "ISA (UK) 500 Audit Evidence",
              "ISA (UK) 315 Identifying and Assessing Risks of Material Misstatement",
              "RICS Service Charge Residential Management Code (2023)",
            ],
          },
        },
        datetime: "2026-02-01T15:53:18.330Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXNVhaX2FiR2dBN2V0MjhvUHBNalQ2UVU",
      },
      {
        status: "processing",
        data: {
          message: "Workflow execution finished. Preparing summary...",
        },
        datetime: "2026-02-01T15:53:23.918Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXOVhaX2FjTEJLTUdGeE44UGk3LTJpQTg",
      },
      {
        status: "processing",
        data: {
          message: "Execution done. Completing the process...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQ25kX2FlWHFFNUtJdmRJUHo3dVMwQXc",
        datetime: "2026-02-01T15:53:44.627Z",
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "Testing is partially complete for the 'Estate Manager' sample. While the employment contract confirms the existence of the role, I have found that the specific service charge line item of £1,310.18 cannot yet be reconciled with the £45,520 annual cost shown in the contract.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the remaining audit evidence (payslips and bank statements) to complete the financial reconciliation and testing.",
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
                status: "pending_upload",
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
                status: "pending_upload",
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
                evidencedAmount: 0,
                discrepancy: 1310.18,
                discrepancyPercentage: 100,
                confidence: 40,
                evidenceReceived: ["employment_contracts"],
                missingEvidence: [
                  "payroll_records",
                  "bank_statements",
                  "hmrc_p32_reports",
                ],
                partialFindings: [
                  "The provided contract for John Smith shows an annual cost of £45,520 (£40,000 base + £5,520 NI). The current claim being tested is for £1,310.18. It is not currently possible to reconcile how the £1,310.18 figure is derived from the £45,520 annual cost without payroll records.",
                ],
                redFlags: [],
                overallConclusion:
                  "We have reviewed the employment contract for the Estate Manager, but we cannot confirm the specific charge of £1,310.18 at this stage. This is Round 1 of the audit, and we only have the contract. To verify that this amount is accurate and was actually paid, we require the payroll records (payslips) and bank statements showing the payments leaving the service charge account. Until then, we cannot determine if this charge is correct.",
                testingRound: 1,
                canConclude: false,
                isaReferences: [
                  "ISA (UK) 500 Audit Evidence",
                  "ISA (UK) 315 Identifying and Assessing Risks of Material Misstatement",
                  "RICS Service Charge Residential Management Code (2023)",
                ],
              },
            ],
          },
        },
        datetime: "2026-02-01T15:53:44.628Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQ25kX2FlWHFFNUtJdmRJUHo3dVMwQXc",
      },
    ],
  },
};
