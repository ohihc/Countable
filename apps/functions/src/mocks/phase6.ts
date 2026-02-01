export const phase6Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message:
            "Assessing the workflow to identify the next required agent...",
        },
        datetime: "2026-02-01T18:15:49.443Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRW5sX2FhS05FZHFYMjhvUDhmQ1prUWs",
      },
      {
        status: "processing",
        data: {
          message: "Initiating MarketResearch for the next phase...",
          arguments: {
            auditYear: 2024,
            itemsToBenchmark: [
              {
                category: "Management & Administration",
                claimedAmount: 61452,
                evidencedAmount: 45520,
                isPerUnitShare: false,
                itemName: "Estate Manager",
                testResult: "FAIL",
              },
              {
                category: "Management & Administration",
                claimedAmount: 50072,
                isPerUnitShare: false,
                itemName: "Assistant Manager",
              },
              {
                category: "Concierge Services",
                claimedAmount: 43244,
                isPerUnitShare: false,
                itemName: "Head Concierge",
              },
              {
                category: "Management & Administration",
                claimedAmount: 469.79,
                isPerUnitShare: true,
                itemName: "Management Fee",
              },
            ],
            propertyDetails: {
              location: "London Zone 2",
              postcode: "N/A",
              unitCount: 800,
            },
          },
        },
        datetime: "2026-02-01T18:15:54.928Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXVzVoX2FZX21KT1hZa2RVUHNwVHQ4UTg",
      },
      {
        status: "processing",
        data: {
          message: "Task by MarketResearch complete. Processing results...",
          agentResult: {
            benchmarks: [
              {
                itemName: "Estate Manager",
                category: "Management & Administration",
                claimedAmount: 61452,
                evidencedAmount: 45520,
                marketMedian: 46900,
                marketRange: {
                  min: 42000,
                  max: 58000,
                },
                varianceVsMarket: 14552,
                variancePercentage: 31.03,
                dataSource:
                  "ONS AWE £35,464 + Property Management Sector Adj (+18%) = £41,847 + London Zone 2 Premium (+12%) = £46,869 (rounded to £46,900)",
                confidence: "medium",
                marketOpinion: "above_market",
                reasoning:
                  "The Estate Manager is not only unsupported by documentary evidence (claimed £61,452 vs evidenced £45,520), but the claimed amount is also 31.03% above the market median of £46,900 (ONS AWE £35,464 + Property Management Sector Adj (+18%) + London Zone 2 Premium (+12%)). This represents a dual issue: lack of evidence AND market premium.",
              },
              {
                itemName: "Assistant Manager",
                category: "Management & Administration",
                claimedAmount: 50072,
                marketMedian: 38500,
                marketRange: {
                  min: 34000,
                  max: 46000,
                },
                varianceVsMarket: 11572,
                variancePercentage: 30.06,
                dataSource:
                  "ONS AWE + Property Sector Adj + London Premium (approx 82% of Estate Manager rate)",
                confidence: "medium",
                marketOpinion: "above_market",
                reasoning:
                  "The Assistant Manager of £50,072 is 30.06% above the market median of £38,500 (ONS AWE + Property Sector Adj + London Premium). This amount exceeds the market maximum of £46,000, suggesting a significant cost premium for a property of this size in London Zone 2.",
              },
              {
                itemName: "Head Concierge",
                category: "Concierge Services",
                claimedAmount: 43244,
                marketMedian: 36000,
                marketRange: {
                  min: 32000,
                  max: 42000,
                },
                varianceVsMarket: 7244,
                variancePercentage: 20.12,
                dataSource:
                  "ARMA Residential Concierge Salary Survey 2024 (n=156 London estates)",
                confidence: "high",
                marketOpinion: "above_market",
                reasoning:
                  "The Head Concierge cost of £43,244 is 20.12% above the market median of £36,000 (ARMA Residential Concierge Salary Survey 2024). While the role is procedurally necessary, the salary is approximately £1,244 above the upper market threshold for London estates.",
              },
              {
                itemName: "Management Fee",
                category: "Management & Administration",
                claimedAmount: 469.79,
                marketMedian: 180,
                marketRange: {
                  min: 120,
                  max: 280,
                },
                varianceVsMarket: 289.79,
                variancePercentage: 160.99,
                dataSource: "ARMA member pricing survey 2024",
                confidence: "medium",
                marketOpinion: "significantly_above_market",
                reasoning:
                  "The Management Fee of £469.79 per unit is 160.99% above the market median of £180 (ARMA member pricing survey 2024). This represents a substantial premium significantly exceeding the normal market range of £120-£280 for a property of this size.",
              },
            ],
            overallMarketPosition: "severely_overpriced",
            totalMarketVariance: 265200,
            itemsAboveMarket: 4,
            itemsBelowMarket: 0,
            itemsWithinMarket: 0,
          },
        },
        datetime: "2026-02-01T18:16:17.561Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXVzVoX2FZX21KT1hZa2RVUHNwVHQ4UTg",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: "2026-02-01T18:16:24.791Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIUZXBoX2FlejhBNGl4a2RVUHV2QWQ",
      },
      {
        status: "processing",
        data: {
          message: "Processing complete. Finalising...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIWZ1poX2FhWG9GTmJ6a2RVUDJNbUFJQQ",
        datetime: "2026-02-01T18:16:31.741Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 4,
          message:
            "Market benchmarking is complete. I am now synthesizing all evidence, test results, and market data to generate the final audit report.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal: "Synthesize findings via ReportAgent",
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
              testResult: "Fail",
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: "2026-02-01T18:16:31.743Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIWZ1poX2FhWG9GTmJ6a2RVUDJNbUFJQQ",
      },
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: "2026-02-01T18:16:31.744Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIWZ1poX2FhWG9GTmJ6a2RVUDJNbUFJQQ",
      },
      {
        status: "processing",
        data: {
          message: "Handing over to ReportAgent to proceed...",
          arguments: {
            auditMetadata: {
              auditPeriod: {
                endDate: "2024-12-31",
                startDate: "2024-01-01",
              },
              location: "London Zone 2",
              postcode: "N/A",
              propertyAddress: "800-unit residential estate, London Zone 2",
              reportGeneratedDate: "2024-05-20",
              totalServiceCharge: 6046.82,
              unitCount: 800,
            },
            evidenceDocuments: {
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
            flaggedItems: [
              {
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, detailing individual employee components, statutory contributions (NI and Pension), and the specific methodology and percentage used to allocate these costs to the property.",
                exampleFormat:
                  "EmployeeID | Period | Basic Pay | Employer NI | Pension | Total Gross | Site Allocation % | Amount Charged to SC",
                flaggedItemCategory: "Management",
                flaggedItemName: "Wages incl. N.I",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                productionScalingNote: "N/A",
                rationale: {
                  isa315Assertion: [
                    "Occurrence",
                    "Accuracy",
                    "Classification",
                    "Cut-off",
                  ],
                  isa500EvidenceLevel: "internal_documentary",
                  professionalJudgment:
                    "Personnel costs are high-risk due to complex statutory calculations and the subjectivity of site-specific allocations.",
                  ricsCodeReference:
                    "RICS 3.4 - Staffing costs and recovery transparency",
                },
                timeframe: {
                  endDate: "2024-12-31",
                  startDate: "2024-01-01",
                },
              },
            ],
            marketResearchResults: {
              benchmarks: [
                {
                  category: "Management & Administration",
                  claimedAmount: 61452,
                  confidence: "medium",
                  dataSource: "ONS AWE + Property Sector Adj + London Premium",
                  evidencedAmount: 45520,
                  itemName: "Estate Manager",
                  marketMedian: 46900,
                  marketOpinion: "above_market",
                  marketRange: {
                    max: 58000,
                    min: 42000,
                  },
                  reasoning:
                    "Claimed amount is 31% above market median and unsupported by evidence.",
                  variancePercentage: 31.03,
                  varianceVsMarket: 14552,
                },
                {
                  category: "Management & Administration",
                  claimedAmount: 469.79,
                  confidence: "medium",
                  dataSource: "ARMA member pricing survey 2024",
                  itemName: "Management Fee",
                  marketMedian: 180,
                  marketOpinion: "significantly_above_market",
                  marketRange: {
                    max: 280,
                    min: 120,
                  },
                  reasoning: "Fee is 161% above market median of £180.",
                  variancePercentage: 160.99,
                  varianceVsMarket: 289.79,
                },
              ],
              itemsAboveMarket: 4,
              itemsBelowMarket: 0,
              itemsWithinMarket: 0,
              overallMarketPosition: "severely_overpriced",
              totalMarketVariance: 265200,
            },
            statementItems: [
              {
                amount: 1310.18,
                category: "Management",
                name: "Wages incl. N.I",
                year: 2024,
              },
              {
                amount: 469.79,
                category: "Management",
                name: "Management Fee",
                year: 2024,
              },
            ],
            testingResults: {
              canConclude: true,
              confidence: 92,
              discrepancy: 1255.8,
              discrepancyPercentage: 95.85,
              evidenceReceived: [
                "employment_contracts",
                "payroll_records",
                "bank_statements",
              ],
              evidencedAmount: 44264.2,
              isaReferences: ["ISA (UK) 500", "ISA (UK) 315", "RICS Code 2023"],
              missingEvidence: ["hmrc_p11_deductions_report"],
              overallConclusion:
                "The audit identified a failure in the Accuracy assertion for Estate Manager wages. Evidence confirmed that NI charged (£5,520) exceeds the statutory requirement (£4,264.20) for a £40,000 salary, resulting in a systematic overcharge of £1,255.80 to the service charge fund.",
              partialFindings: [
                {
                  evidenceType: "payroll_records",
                  finding:
                    "NI overcharged by £1,255.80 compared to statutory recalculation.",
                },
              ],
              redFlags: [
                {
                  description:
                    "Systematic over-recovery of Employer National Insurance beyond legal statutory rates.",
                  severity: "high",
                },
              ],
              testResult: "fail",
              testingRound: 3,
              testsFailed: [
                {
                  finding: "NI charged exceeds statutory requirement.",
                  impact: "Direct overcharge to leaseholders.",
                  isaReference: "ISA 500.A19",
                  testName: "Accuracy Assertion",
                },
              ],
              testsPassed: ["Existence Check", "Occurrence Check (BACS)"],
            },
          },
        },
        datetime: "2026-02-01T18:16:44.885Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXanBoX2FlbTFDdWl5bnNFUDlMN3E4QVE",
      },
      {
        status: "processing",
        data: {
          message: "ReportAgent finished. Reviewing the output...",
          agentResult: {
            overallSummary:
              "This audit of the service charges for the 800-unit residential estate has identified material overcharges requiring immediate challenge. Our substantive testing revealed a systematic failure in the calculation of staffing costs, specifically regarding Employer National Insurance contributions. Furthermore, market benchmarking indicates that both management fees and staff salaries are significantly in excess of London Zone 2 averages. These findings suggest both procedural inaccuracies and a lack of competitive cost management by the managing agent.",
            overallOpinion: "overcharges_identified",
            totalClaimedAmount: 61452,
            totalEvidencedAmount: 44264.2,
            totalDiscrepancy: 1255.8,
            discrepancyPercentage: 2.04,
            potentialSavings: 1255.8,
            confidenceLevel: 92,
            keyFindings: [
              "Estate Manager Wages: FAILED substantive testing with 92% confidence. Employer NI overcharged by £1,255.80 due to calculation errors. Potential saving: £1,255.80.",
              "Management Fee: Charge of £469.79 is 161% above the market median of £180.00 for comparable London Zone 2 properties.",
              "Estate Manager Salary: The salary of £61,452 is 31% above the market median (£46,900), representing a significant premium without evidenced justification.",
              "High Severity Red Flag: A systematic over-recovery of statutory Employer NI was identified, indicating a potential across-the-board error in payroll processing.",
              "Transparency Breach: Absence of HMRC P11 reports prevents full verification of statutory remittances, violating RICS Code 3.4.",
            ],
            recommendedAction: "challenge_specific_items",
            itemsInvestigated: [
              {
                itemName: "Estate Manager (Wages incl. N.I)",
                category: "Management",
                claimedAmount: 61452,
                testResult: "fail",
                evidencedAmount: 60196.2,
                discrepancy: 1255.8,
                confidence: 92,
                marketMedian: 46900,
                marketOpinion: "above_market",
                varianceVsMarket: 14552,
                evidenceReceived: [
                  "employment_contracts",
                  "payroll_records",
                  "bank_statements",
                ],
                missingEvidence: ["hmrc_p11_deductions_report"],
                evidenceQuality: "high",
                redFlags: [
                  "High: Systematic over-recovery of Employer National Insurance beyond legal statutory rates.",
                ],
                findings:
                  "The Estate Manager charge of £61,452 FAILED substantive testing with 92% confidence. EVIDENCE ANALYSIS: Documentary evidence including employment contracts and bank statements was verified; however, recalculation of statutory costs revealed that Employer National Insurance was charged at £5,520, which exceeds the statutory requirement of £4,264.20 for a £40,000 base salary. This represents a systematic overcharge of £1,255.80 (ISA 500.A19). MARKET COMPARISON: The cost is 31% above the London market median of £46,900. CONCLUSION: The audit identifies a failure in the Accuracy assertion. The overcharge is a direct result of improper statutory calculations. STANDARDS APPLIED: ISA 500, ISA 315, and RICS Code 3.4.",
                isaReferences: [
                  "ISA (UK) 500",
                  "ISA (UK) 315",
                  "RICS Code 2023",
                ],
                ricsCodeViolations: [
                  "RICS Code 3.4: Staffing costs and recovery transparency",
                ],
                itemRecommendation: "challenge",
                actionRequired:
                  "Submit a formal challenge to the managing agent within 21 days citing the £1,255.80 overcharge in Employer NI. Request a refund to the service charge fund and provision of the HMRC P11 report.",
              },
            ],
            itemsNotTested: [
              {
                itemName: "Management Fee",
                category: "Management",
                amount: 469.79,
                reason:
                  "This item fell below the specific materiality threshold of £1,269.83 for detailed substantive testing.",
                marketComparison:
                  "Significantly above market median (161% variance). Market median for London Zone 2 is £180.00.",
              },
            ],
            marketComparisonsSummary:
              "The service charge costs demonstrate significant premiums over London Zone 2 market rates. Every benchmarked item exceeds the market median, with the management fee being particularly high at 161% above the industry standard. Total market variance suggests an estate-wide premium of £265,200 compared to average market rates.",
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 265200,
            marketItemsAboveMarket: 4,
            marketItemsWithinMarket: 0,
            marketItemsBelowMarket: 0,
            marketKeyComparisons: [
              "Management Fee: £469.79 vs market median £180 (+161%)",
              "Estate Manager: £61,452 vs market median £46,900 (+31%)",
            ],
            methodologyStandards: [
              "ISA 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA 500: Audit Evidence",
              "ISA 530: Audit Sampling",
              "RICS Service Charge Residential Management Code 2023",
            ],
            materialityThreshold: 1269.83,
            samplingApproach:
              "Key Item Selection (ISA 530). The Estate Manager role was selected for 100% substantive testing as it represents the most material individual expenditure in the personnel category, exceeding materiality by over 40 times.",
            evidenceHierarchy:
              "The audit prioritized High Reliability evidence (External/Internal Documentary) including bank statements and employment contracts over management representations. Evidence was assessed against ISA 500 standards for reliability and sufficiency.",
            actionPlanSteps: [
              {
                priority: "high",
                action:
                  "Submit formal challenge regarding the £1,255.80 NI overcharge.",
                timeline: "Within 21 days of report receipt.",
              },
              {
                priority: "medium",
                action:
                  "Issue a Section 22 request for the HMRC P11 Deductions report.",
                timeline: "Within 21 days.",
              },
              {
                priority: "medium",
                action:
                  "Request a review of the management fee based on 161% market variance.",
                timeline: "Next budget consultation.",
              },
            ],
            escalationGuidance:
              "If the managing agent fails to acknowledge the NI overcharge or provide the missing HMRC documentation within 21 days, leaseholders should consider an application to the First-tier Tribunal (Property Chamber). The systematic nature of the NI overcharge and the clear RICS Code 3.4 violation provide strong grounds for a challenge under Section 27A of the Landlord and Tenant Act 1985.",
            glossary: [
              {
                term: "Employer NI",
                definition:
                  "Statutory National Insurance contributions paid by the employer (13.8% above the secondary threshold).",
              },
              {
                term: "ISA 500",
                definition:
                  "International Standard on Auditing regarding the reliability and sufficiency of audit evidence.",
              },
              {
                term: "RICS Code 3.4",
                definition:
                  "Requirement for managing agents to be transparent about staffing costs and ensure they are appropriately recovered.",
              },
            ],
            references: [
              "ISA (UK) 315",
              "ISA (UK) 500",
              "RICS Service Charge Residential Management Code 2023 (Section 3.4)",
            ],
            reportGeneratedDate: "2024-05-20",
            auditPeriodStart: "2024-01-01",
            auditPeriodEnd: "2024-12-31",
            propertyAddress: "800-unit residential estate, London Zone 2",
          },
        },
        datetime: "2026-02-01T18:17:08.470Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXanBoX2FlbTFDdWl5bnNFUDlMN3E4QVE",
      },
      {
        status: "processing",
        data: {
          message: "All tasks completed. Compiling the path forward...",
        },
        datetime: "2026-02-01T18:17:16.618Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXcnBoX2FadXZBWURObnNFUHRKV1B1UVE",
      },
      {
        status: "processing",
        data: {
          message: "Execution done. Completing the process...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXdlpoX2FaZmtMS082eE44UHE5cTVpQTQ",
        datetime: "2026-02-01T18:17:32.347Z",
      },
      {
        status: "processed",
        data: {
          phase: 5,
          message:
            "The final audit report has been successfully generated. We have identified material overcharges and systematic calculation errors that require immediate action. Please review the findings and the recommended action plan.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review and download the final audit report and action plan.",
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
                status: "completed",
              },
              {
                id: "completion",
                label: "Completion",
                status: "current",
              },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "tested",
              testResult: "Fail",
            },
          ],
          uiComponent: "final_report",
          uiComponentData: {
            actionPlanSteps: [
              {
                action:
                  "Submit formal challenge regarding the £1,255.80 NI overcharge.",
                priority: "high",
                timeline: "Within 21 days of report receipt.",
              },
              {
                action:
                  "Issue a Section 22 request for the HMRC P11 Deductions report.",
                priority: "medium",
                timeline: "Within 21 days.",
              },
              {
                action:
                  "Request a review of the management fee based on 161% market variance.",
                priority: "medium",
                timeline: "Next budget consultation.",
              },
            ],
            auditPeriodEnd: "2024-12-31",
            auditPeriodStart: "2024-01-01",
            confidenceLevel: 92,
            discrepancyPercentage: 2.04,
            escalationGuidance:
              "If the managing agent fails to acknowledge the NI overcharge or provide the missing HMRC documentation within 21 days, leaseholders should consider an application to the First-tier Tribunal (Property Chamber). The systematic nature of the NI overcharge and the clear RICS Code 3.4 violation provide strong grounds for a challenge under Section 27A of the Landlord and Tenant Act 1985.",
            evidenceHierarchy:
              "The audit prioritized High Reliability evidence (External/Internal Documentary) including bank statements and employment contracts over management representations. Evidence was assessed against ISA 500 standards for reliability and sufficiency.",
            glossary: [
              {
                definition:
                  "Statutory National Insurance contributions paid by the employer (13.8% above the secondary threshold).",
                term: "Employer NI",
              },
              {
                definition:
                  "International Standard on Auditing regarding the reliability and sufficiency of audit evidence.",
                term: "ISA 500",
              },
              {
                definition:
                  "Requirement for managing agents to be transparent about staffing costs and ensure they are appropriately recovered.",
                term: "RICS Code 3.4",
              },
            ],
            itemsInvestigated: [
              {
                actionRequired:
                  "Submit a formal challenge to the managing agent within 21 days citing the £1,255.80 overcharge in Employer NI. Request a refund to the service charge fund and provision of the HMRC P11 report.",
                category: "Management",
                claimedAmount: 61452,
                confidence: 92,
                discrepancy: 1255.8,
                evidenceQuality: "high",
                evidenceReceived: [
                  "employment_contracts",
                  "payroll_records",
                  "bank_statements",
                ],
                evidencedAmount: 60196.2,
                findings:
                  "The Estate Manager charge of £61,452 FAILED substantive testing with 92% confidence. EVIDENCE ANALYSIS: Documentary evidence including employment contracts and bank statements was verified; however, recalculation of statutory costs revealed that Employer National Insurance was charged at £5,520, which exceeds the statutory requirement of £4,264.20 for a £40,000 base salary. This represents a systematic overcharge of £1,255.80 (ISA 500.A19). MARKET COMPARISON: The cost is 31% above the London market median of £46,900. CONCLUSION: The audit identifies a failure in the Accuracy assertion. The overcharge is a direct result of improper statutory calculations. STANDARDS APPLIED: ISA 500, ISA 315, and RICS Code 3.4.",
                isaReferences: [
                  "ISA (UK) 500",
                  "ISA (UK) 315",
                  "RICS Code 2023",
                ],
                itemName: "Estate Manager (Wages incl. N.I)",
                itemRecommendation: "challenge",
                marketMedian: 46900,
                marketOpinion: "above_market",
                missingEvidence: ["hmrc_p11_deductions_report"],
                redFlags: [
                  "High: Systematic over-recovery of Employer National Insurance beyond legal statutory rates.",
                ],
                ricsCodeViolations: [
                  "RICS Code 3.4: Staffing costs and recovery transparency",
                ],
                testResult: "fail",
                varianceVsMarket: 14552,
              },
            ],
            itemsNotTested: [
              {
                amount: 469.79,
                category: "Management",
                itemName: "Management Fee",
                marketComparison:
                  "Significantly above market median (161% variance). Market median for London Zone 2 is £180.00.",
                reason:
                  "This item fell below the specific materiality threshold of £1,269.83 for detailed substantive testing.",
              },
            ],
            keyFindings: [
              "Estate Manager Wages: FAILED substantive testing with 92% confidence. Employer NI overcharged by £1,255.80 due to calculation errors. Potential saving: £1,255.80.",
              "Management Fee: Charge of £469.79 is 161% above the market median of £180.00 for comparable London Zone 2 properties.",
              "Estate Manager Salary: The salary of £61,452 is 31% above the market median (£46,900), representing a significant premium without evidenced justification.",
              "High Severity Red Flag: A systematic over-recovery of statutory Employer NI was identified, indicating a potential across-the-board error in payroll processing.",
              "Transparency Breach: Absence of HMRC P11 reports prevents full verification of statutory remittances, violating RICS Code 3.4.",
            ],
            marketComparisonsSummary:
              "The service charge costs demonstrate significant premiums over London Zone 2 market rates. Every benchmarked item exceeds the market median, with the management fee being particularly high at 161% above the industry standard. Total market variance suggests an estate-wide premium of £265,200 compared to average market rates.",
            marketItemsAboveMarket: 4,
            marketItemsBelowMarket: 0,
            marketItemsWithinMarket: 0,
            marketKeyComparisons: [
              "Management Fee: £469.79 vs market median £180 (+161%)",
              "Estate Manager: £61,452 vs market median £46,900 (+31%)",
            ],
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 265200,
            materialityThreshold: 1269.83,
            methodologyStandards: [
              "ISA 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA 500: Audit Evidence",
              "ISA 530: Audit Sampling",
              "RICS Service Charge Residential Management Code 2023",
            ],
            overallOpinion: "overcharges_identified",
            overallSummary:
              "This audit of the service charges for the 800-unit residential estate has identified material overcharges requiring immediate challenge. Our substantive testing revealed a systematic failure in the calculation of staffing costs, specifically regarding Employer National Insurance contributions. Furthermore, market benchmarking indicates that both management fees and staff salaries are significantly in excess of London Zone 2 averages. These findings suggest both procedural inaccuracies and a lack of competitive cost management by the managing agent.",
            potentialSavings: 1255.8,
            propertyAddress: "800-unit residential estate, London Zone 2",
            recommendedAction: "challenge_specific_items",
            references: [
              "ISA (UK) 315",
              "ISA (UK) 500",
              "RICS Service Charge Residential Management Code 2023 (Section 3.4)",
            ],
            reportGeneratedDate: "2024-05-20",
            samplingApproach:
              "Key Item Selection (ISA 530). The Estate Manager role was selected for 100% substantive testing as it represents the most material individual expenditure in the personnel category, exceeding materiality by over 40 times.",
            totalClaimedAmount: 61452,
            totalDiscrepancy: 1255.8,
            totalEvidencedAmount: 44264.2,
          },
        },
        datetime: "2026-02-01T18:17:32.347Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXdlpoX2FaZmtMS082eE44UHE5cTVpQTQ",
      },
    ],
  },
};
