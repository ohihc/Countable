export const phase6Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tpQ2FaaUVNdm45eE44UC01UFkwUVk",
      },
      {
        status: "processing",
        data: {
          message: "Engaging with MarketResearch to process the request...",
          arguments: {
            auditYear: 2024,
            itemsToBenchmark: [
              {
                category: "Management",
                claimedAmount: 469.79,
                isPerUnitShare: true,
                itemName: "Management Fee",
              },
              {
                category: "Management",
                claimedAmount: 1310.18,
                discrepancy: 17187.8,
                discrepancyPercentage: 27.97,
                evidencedAmount: 44264.2,
                isPerUnitShare: true,
                itemName: "Wages incl. N.I",
                testResult: "FAIL",
              },
            ],
            propertyDetails: {
              location: "London",
              postcode: "Unknown",
              unitCount: 800,
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXVkttQ2FlQzJHX0RCdmRJUDRJRHpnUVU",
      },
      {
        status: "processing",
        data: {
          message: "Task by MarketResearch complete. Processing results...",
          agentResult: {
            benchmarks: [
              {
                itemName: "Management Fee",
                category: "Management",
                claimedAmount: 469.79,
                marketMedian: 180,
                marketRange: { min: 120, max: 280 },
                varianceVsMarket: 289.79,
                variancePercentage: 161,
                dataSource: "ARMA member pricing survey 2024",
                confidence: "high",
                marketOpinion: "significantly_above_market",
                reasoning:
                  "The Management Fee of £469.79 per unit is 161.00% above the market median of £180.00 (ARMA member pricing survey 2024). This amount falls significantly outside the expected market range of £120-£280 per unit annually, suggesting potential for cost negotiation for a development of 800 units.",
              },
              {
                itemName: "Wages incl. N.I",
                category: "Management",
                claimedAmount: 1048144,
                evidencedAmount: 44264.2,
                marketMedian: 46900,
                marketRange: { min: 42000, max: 58000 },
                varianceVsMarket: 1001244,
                variancePercentage: 2134.85,
                dataSource:
                  "ONS AWE £35,464 + Property Management Sector Adj (+18%) = £41,847 + London Zone 2 Premium (+12%) = £46,869 (rounded to £46,900)",
                confidence: "medium",
                marketOpinion: "significantly_above_market",
                reasoning:
                  "The Wages incl. N.I is not only unsupported by documentary evidence (claimed £1,048,144.00 vs evidenced £44,264.20), but the claimed amount is also 2134.85% above the market median of £46,900 (ONS AWE/Property Sector Adj/London Premium). This represents a dual issue: a substantial lack of evidence and an extreme market outlier.",
              },
            ],
            overallMarketPosition: "severely_overpriced",
            totalMarketVariance: 1001533.79,
            itemsAboveMarket: 2,
            itemsBelowMarket: 0,
            itemsWithinMarket: 0,
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXVkttQ2FlQzJHX0RCdmRJUDRJRHpnUVU",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXZ3FtQ2Fack9IYmlXdmRJUDVfamRvQVU",
      },
      {
        status: "processing",
        data: { message: "All steps finished. Finalising output..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXakttQ2FmS3lBci1YMjhvUC03Zmg4UTA",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 4,
          message:
            "Market research analysis has been finalized, identifying that service charges are significantly above market medians. I am now proceeding to consolidate all findings, test results, and benchmarks into the final audit report.",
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
              testResult: "Fail",
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXakttQ2FmS3lBci1YMjhvUC03Zmg4UTA",
      },
      {
        status: "processing",
        data: { message: "Evaluating current state to plan the next move..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXakttQ2FmS3lBci1YMjhvUC03Zmg4UTA",
      },
      {
        status: "processing",
        data: {
          message: "Handing over to ReportAgent to proceed...",
          arguments: {
            auditMetadata: {
              auditPeriod: { endDate: "2024-12-31", startDate: "2024-01-01" },
              location: "London",
              postcode: "Unknown",
              propertyAddress: "London Estate (800 Units)",
              reportGeneratedDate: "2024-05-22",
              totalServiceCharge: 6046.82,
              unitCount: 800,
            },
            evidenceDocuments: {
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
            flaggedItems: [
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
                  "In a production environment, this request would be decomposed into three distinct listings: 1) Anonymized Payroll Transaction Ledger (for Accuracy), 2) Staffing Allocation Matrix (for Allocation/RICS compliance), and 3) A Statutory Contribution Reconciliation (for NI/Pension verification).",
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
            marketResearchResults: {
              benchmarks: [
                {
                  category: "Management",
                  claimedAmount: 469.79,
                  confidence: "high",
                  dataSource: "ARMA member pricing survey 2024",
                  itemName: "Management Fee",
                  marketMedian: 180,
                  marketOpinion: "significantly_above_market",
                  marketRange: { max: 280, min: 120 },
                  reasoning:
                    "The Management Fee of £469.79 per unit is 161.00% above the market median of £180.00 (ARMA member pricing survey 2024). This amount falls significantly outside the expected market range of £120-£280 per unit annually, suggesting potential for cost negotiation for a development of 800 units.",
                  variancePercentage: 161,
                  varianceVsMarket: 289.79,
                },
                {
                  category: "Management",
                  claimedAmount: 1048144,
                  confidence: "medium",
                  dataSource:
                    "ONS AWE £35,464 + Property Management Sector Adj (+18%) = £41,847 + London Zone 2 Premium (+12%) = £46,869 (rounded to £46,900)",
                  evidencedAmount: 44264.2,
                  itemName: "Wages incl. N.I",
                  marketMedian: 46900,
                  marketOpinion: "significantly_above_market",
                  marketRange: { max: 58000, min: 42000 },
                  reasoning:
                    "The Wages incl. N.I is not only unsupported by documentary evidence (claimed £1,048,144.00 vs evidenced £44,264.20), but the claimed amount is also 2134.85% above the market median of £46,900 (ONS AWE/Property Sector Adj/London Premium). This represents a dual issue: a substantial lack of evidence and an extreme market outlier.",
                  variancePercentage: 2134.85,
                  varianceVsMarket: 1001244,
                },
              ],
              itemsAboveMarket: 2,
              itemsBelowMarket: 0,
              itemsWithinMarket: 0,
              overallMarketPosition: "severely_overpriced",
              totalMarketVariance: 1001533.79,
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
              discrepancy: 17187.8,
              discrepancyPercentage: 27.97,
              evidenceReceived: [
                "payroll_records",
                "site_allocation_schedule",
                "employment_contract",
                "employer_ni_calculation",
                "bank_statement",
              ],
              evidencedAmount: 44264.2,
              isaReferences: [
                "ISA (UK) 500 - Audit Evidence",
                "ISA (UK) 315 - Identifying and Assessing the Risks of Material Misstatement",
                "RICS Service Charge Residential Management Code (2023) - Section 4.5",
              ],
              missingEvidence: [],
              overallConclusion:
                "The audit of the Estate Manager's wages has resulted in a failure. While the employee's existence is confirmed by a contract and bank payments, the amount charged to your service charge account (£61,452) is significantly higher than the evidenced salary and national insurance (£44,264). This means there is an unexplained surplus of £17,187.80 being taken from your funds. This often happens if a managing agent adds 'hidden' admin fees or employer costs that aren't part of the actual salary. We recommend challenging the managing agent to refund this difference or provide evidence of where this extra £17k was spent.",
              partialFindings: [
                {
                  evidenceType: "employer_ni_calculation",
                  finding:
                    "Auditor recalculation indicates that Employer National Insurance has been charged as a flat 13.8% of gross salary without applying the statutory £9,100 secondary threshold.",
                },
                {
                  evidenceType: "payroll_records",
                  finding:
                    "Significant variance of £17,187.80 between claimed annual cost and contracted salary + NI for EMP-001.",
                },
              ],
              redFlags: [
                {
                  description:
                    "Material discrepancy of 27.97% between contractual salary costs and the amount actually billed to the service charge account.",
                  severity: "high",
                },
                {
                  description:
                    "Potential inclusion of corporate overheads or management fees disguised within the 'Wages' line item.",
                  severity: "medium",
                },
              ],
              testResult: "fail",
              testingRound: 5,
              testsFailed: [
                {
                  finding:
                    "The total cost charged to the service charge (£61,452.00) exceeds the evidenced contractual costs. The contract shows a gross salary of £40,000.00, and the recalculated Employer NI is £4,264.20, totaling £44,264.20. There is an unexplained variance of £17,187.80.",
                  impact:
                    "Leaseholders are being overcharged by £17,187.80, representing a 27.97% inflation over the evidenced payroll costs.",
                  isaReference: "ISA (UK) 315.A190",
                  testName: "Accuracy Assertion - Recalculation",
                },
              ],
              testsPassed: [
                "Existence Check: Employment contract and bank BACS transfers confirm the Estate Manager is a valid employee.",
                "Occurrence Check: Bank statement payments confirm salary left the service charge account during Q4 2024.",
                "Employee Dedication: Site allocation schedule confirms 100% assignment to this property.",
              ],
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIWbXFtQ2FlSDZIOGZheHMwUHphYkhDQQ",
      },
      {
        status: "processing",
        data: {
          message: "Task by ReportAgent complete. Processing results...",
          agentResult: {
            overallSummary:
              "This audit of London Estate (800 Units) has identified significant material overcharges totaling £17,187.80 within the management staffing costs, alongside management fees that exceed London market medians by 161.0%. The most critical finding relates to the Estate Manager's payroll, where the amount billed to leaseholders (£61,452.00) far exceeds the evidenced contractual costs and statutory contributions (£44,264.20). Furthermore, the managing agent has incorrectly calculated Employer National Insurance by failing to apply the £9,100 statutory threshold, resulting in systematic overbilling. Given the high confidence level of 92.0% and the severity of the discrepancies, immediate formal challenge and potential escalation to the First-tier Tribunal are recommended.",
            overallOpinion: "overcharges_identified",
            totalClaimedAmount: 61452,
            totalEvidencedAmount: 44264.2,
            totalDiscrepancy: 17187.8,
            discrepancyPercentage: 27.97,
            potentialSavings: 17187.8,
            confidenceLevel: 92,
            keyFindings: [
              "Estate Manager Wages: FAIL with 92.0% confidence. Unexplained discrepancy of £17,187.80 identified between contract and billing.",
              "National Insurance Overcharge: Employer NI was applied to the full salary without the £9,100 statutory secondary threshold.",
              "Management Fee Variance: Current fee of £469.79 per unit is 161.0% above the London market median of £180.00.",
              "Staffing Transparency: Extreme variance of 2134.85% between claimed estate-wide wages (£1.04m) and sector benchmarks suggest major allocation issues.",
              "Evidence Reliability: While employee existence is confirmed, financial accuracy is low due to unexplained 27.97% markup on costs.",
            ],
            recommendedAction: "escalate_to_tribunal",
            itemsInvestigated: [
              {
                itemName: "Estate Manager (EMP-001)",
                category: "Management",
                claimedAmount: 61452,
                testResult: "fail",
                evidencedAmount: 44264.2,
                discrepancy: 17187.8,
                confidence: 92,
                marketMedian: 46900,
                marketOpinion: "significantly_above_market",
                varianceVsMarket: 14552,
                evidenceReceived: [
                  "payroll_records",
                  "site_allocation_schedule",
                  "employment_contract",
                  "employer_ni_calculation",
                  "bank_statement",
                ],
                missingEvidence: [],
                evidenceQuality: "high",
                redFlags: [
                  "High: Material discrepancy of 27.97% between contractual salary costs and the amount actually billed to the service charge account.",
                  "Medium: Potential inclusion of corporate overheads or management fees disguised within the Wages line item.",
                ],
                findings:
                  "The Estate Manager charge of £61,452.00 FAILED substantive testing with 92.0% confidence. EVIDENCE ANALYSIS: Documentary evidence including employment contracts and bank statements supports a total cost of £44,264.20 (comprising £40,000 gross salary and £4,264.20 recalculated Employer NI), representing a discrepancy of £17,187.80. Auditor recalculation confirms the managing agent incorrectly applied Employer NI as a flat 13.8% and added significant unexplained costs. MARKET COMPARISON: The cost is significantly above the London market median of £46,900. CONCLUSION: This represents a material overcharge and a breach of RICS Code 4.5 transparency requirements.",
                isaReferences: [
                  "ISA (UK) 500 - Audit Evidence",
                  "ISA (UK) 315 - Identifying and Assessing the Risks of Material Misstatement",
                ],
                ricsCodeViolations: [
                  "Section 4.5 - Cost Allocation transparency failure",
                ],
                itemRecommendation: "challenge",
                actionRequired:
                  "Submit formal challenge to managing agent within 21 days citing ISA 500 and RICS Code 4.5. Request refund of £17,187.80 or provision of evidence justifying the surplus.",
              },
            ],
            itemsNotTested: [
              {
                itemName: "Management Fee",
                category: "Management",
                amount: 469.79,
                reason:
                  "Below materiality threshold for substantive payroll testing but flagged for significant market variance.",
                marketComparison:
                  "This cost is significantly above market at 161.0% above market median of £180.00.",
              },
            ],
            marketComparisonsSummary:
              "The estate's service charges are classified as SEVERELY OVERPRICED. Both management fees and staffing costs exhibit extreme premiums above London Zone 2 benchmarks. Specifically, management fees are 161.0% above the median, while staffing costs show a dual failure of lack of evidence and extreme market variance. Total market variance for tested management items exceeds £1,000,000 across the estate.",
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 1001533.79,
            marketItemsAboveMarket: 2,
            marketItemsWithinMarket: 0,
            marketItemsBelowMarket: 0,
            marketKeyComparisons: [
              "Management Fee: £469.79 vs market median £180.00 (+161.0%)",
              "Wages incl. N.I (Estate Total): £1,048,144 vs sector median £46,900 per manager (+2134.8%)",
            ],
            methodologyStandards: [
              "ISA (UK) 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA (UK) 500: Audit Evidence",
              "ISA (UK) 530: Audit Sampling",
              "RICS Service Charge Residential Management Code 2023 Section 3.2",
              "RICS Service Charge Residential Management Code 2023 Section 4.5",
            ],
            materialityThreshold: 1269.83,
            samplingApproach:
              "Key Item Selection (ISA 530). This audit focused on the Estate Manager (EMP-001) as the highest-value payroll item, representing 5.86% of the total staffing budget, to provide a representative test of payroll accuracy and allocation integrity.",
            evidenceHierarchy:
              "The audit applied ISA 500 standards, prioritizing external documentary evidence (bank statements and HMRC-aligned recalculations) and independent contracts over internal management schedules.",
            actionPlanSteps: [
              {
                priority: "high",
                action:
                  "Challenge Estate Manager wages overcharge (£17,187.80 refund)",
                timeline: "Within 21 days of report receipt",
              },
              {
                priority: "high",
                action:
                  "Issue Section 22 request for breakdown of full £1.04m estate wage bill",
                timeline: "Within 21 days of report receipt",
              },
              {
                priority: "medium",
                action:
                  "Request competitive tender for management contract per RICS Code 4.2",
                timeline: "Next contract renewal period",
              },
            ],
            escalationGuidance:
              "Based on the material overcharge of £17,187.80 and 92% confidence in findings, escalation to the First-tier Tribunal (Property Chamber) is recommended if the managing agent fails to provide a refund or satisfactory evidence within 21 days. Key evidence for submission includes the ISA-compliant NI recalculation and contractual salary discrepancy.",
            glossary: [
              {
                term: "ISA (UK)",
                definition:
                  "International Standards on Auditing (United Kingdom) - professional standards for conducting audits, ensuring consistency and quality in evidence assessment.",
              },
              {
                term: "RICS Code",
                definition:
                  "Royal Institution of Chartered Surveyors Service Charge Code 2023 - industry best practice for residential management regarding transparency and cost justification.",
              },
              {
                term: "Employer NI",
                definition:
                  "National Insurance contributions paid by the employer on top of gross salary. In 2024/25, this is 13.8% on earnings above £9,100.",
              },
              {
                term: "Materiality",
                definition:
                  "The financial threshold above which errors or overcharges are considered significant enough to warrant detailed investigation.",
              },
              {
                term: "Section 22",
                definition:
                  "A statutory right under the Landlord and Tenant Act 1985 for leaseholders to inspect service charge accounts and supporting documents.",
              },
            ],
            references: [
              "ISA (UK) 500: Audit Evidence - Assessing reliability of payroll data.",
              "ISA (UK) 315: Assessing Risks of Material Misstatement - Used to target high-value staffing costs.",
              "RICS Code 3.2: Requirements for service breakdown and staffing transparency.",
              "RICS Code 4.5: Standards for cost allocation and justification to leaseholders.",
            ],
            reportGeneratedDate: "2024-05-22",
            auditPeriodStart: "2024-01-01",
            auditPeriodEnd: "2024-12-31",
            propertyAddress: "London Estate (800 Units)",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIWbXFtQ2FlSDZIOGZheHMwUHphYkhDQQ",
      },
      {
        status: "processing",
        data: { message: "All tasks completed. Compiling the path forward..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeXFtQ2FjbkZDcEcwdmRJUHpZMnJrUWM",
      },
      {
        status: "processing",
        data: { message: "Processing complete. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXM0ttQ2FmLXhJOVRmdmRJUGx1eTYwQVk",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 5,
          message:
            "The final audit report is now complete. We have identified significant material overcharges in 'Wages incl. N.I' (£17,187.80) and found 'Management Fees' to be 161% above market benchmarks. Please review the executive summary and recommended action plan.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review final report and decide on escalation to First-tier Tribunal.",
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
              { id: "completion", label: "Completion", status: "current" },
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
          uiComponent: "final_report",
          uiComponentData: {
            actionPlanSteps: [
              {
                action:
                  "Challenge Estate Manager wages overcharge (£17,187.80 refund)",
                priority: "high",
                timeline: "Within 21 days of report receipt",
              },
              {
                action:
                  "Issue Section 22 request for breakdown of full £1.04m estate wage bill",
                priority: "high",
                timeline: "Within 21 days of report receipt",
              },
              {
                action:
                  "Request competitive tender for management contract per RICS Code 4.2",
                priority: "medium",
                timeline: "Next contract renewal period",
              },
            ],
            auditPeriodEnd: "2024-12-31",
            auditPeriodStart: "2024-01-01",
            confidenceLevel: 92,
            discrepancyPercentage: 27.97,
            escalationGuidance:
              "Based on the material overcharge of £17,187.80 and 92% confidence in findings, escalation to the First-tier Tribunal (Property Chamber) is recommended if the managing agent fails to provide a refund or satisfactory evidence within 21 days. Key evidence for submission includes the ISA-compliant NI recalculation and contractual salary discrepancy.",
            evidenceHierarchy:
              "The audit applied ISA 500 standards, prioritizing external documentary evidence (bank statements and HMRC-aligned recalculations) and independent contracts over internal management schedules.",
            glossary: [
              {
                definition:
                  "International Standards on Auditing (United Kingdom) - professional standards for conducting audits, ensuring consistency and quality in evidence assessment.",
                term: "ISA (UK)",
              },
              {
                definition:
                  "Royal Institution of Chartered Surveyors Service Charge Code 2023 - industry best practice for residential management regarding transparency and cost justification.",
                term: "RICS Code",
              },
              {
                definition:
                  "National Insurance contributions paid by the employer on top of gross salary. In 2024/25, this is 13.8% on earnings above £9,100.",
                term: "Employer NI",
              },
              {
                definition:
                  "The financial threshold above which errors or overcharges are considered significant enough to warrant detailed investigation.",
                term: "Materiality",
              },
              {
                definition:
                  "A statutory right under the Landlord and Tenant Act 1985 for leaseholders to inspect service charge accounts and supporting documents.",
                term: "Section 22",
              },
            ],
            itemsInvestigated: [
              {
                actionRequired:
                  "Submit formal challenge to managing agent within 21 days citing ISA 500 and RICS Code 4.5. Request refund of £17,187.80 or provision of evidence justifying the surplus.",
                category: "Management",
                claimedAmount: 61452,
                confidence: 92,
                discrepancy: 17187.8,
                evidenceQuality: "high",
                evidenceReceived: [
                  "payroll_records",
                  "site_allocation_schedule",
                  "employment_contract",
                  "employer_ni_calculation",
                  "bank_statement",
                ],
                evidencedAmount: 44264.2,
                findings:
                  "The Estate Manager charge of £61,452.00 FAILED substantive testing with 92.0% confidence. EVIDENCE ANALYSIS: Documentary evidence including employment contracts and bank statements supports a total cost of £44,264.20 (comprising £40,000 gross salary and £4,264.20 recalculated Employer NI), representing a discrepancy of £17,187.80. Auditor recalculation confirms the managing agent incorrectly applied Employer NI as a flat 13.8% and added significant unexplained costs. MARKET COMPARISON: The cost is significantly above the London market median of £46,900. CONCLUSION: This represents a material overcharge and a breach of RICS Code 4.5 transparency requirements.",
                isaReferences: [
                  "ISA (UK) 500 - Audit Evidence",
                  "ISA (UK) 315 - Identifying and Assessing the Risks of Material Misstatement",
                ],
                itemName: "Estate Manager (EMP-001)",
                itemRecommendation: "challenge",
                marketMedian: 46900,
                marketOpinion: "significantly_above_market",
                missingEvidence: [],
                redFlags: [
                  "High: Material discrepancy of 27.97% between contractual salary costs and the amount actually billed to the service charge account.",
                  "Medium: Potential inclusion of corporate overheads or management fees disguised within the Wages line item.",
                ],
                ricsCodeViolations: [
                  "Section 4.5 - Cost Allocation transparency failure",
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
                  "This cost is significantly above market at 161.0% above market median of £180.00.",
                reason:
                  "Below materiality threshold for substantive payroll testing but flagged for significant market variance.",
              },
            ],
            keyFindings: [
              "Estate Manager Wages: FAIL with 92.0% confidence. Unexplained discrepancy of £17,187.80 identified between contract and billing.",
              "National Insurance Overcharge: Employer NI was applied to the full salary without the £9,100 statutory secondary threshold.",
              "Management Fee Variance: Current fee of £469.79 per unit is 161.0% above the London market median of £180.00.",
              "Staffing Transparency: Extreme variance of 2134.85% between claimed estate-wide wages (£1.04m) and sector benchmarks suggest major allocation issues.",
              "Evidence Reliability: While employee existence is confirmed, financial accuracy is low due to unexplained 27.97% markup on costs.",
            ],
            marketComparisonsSummary:
              "The estate's service charges are classified as SEVERELY OVERPRICED. Both management fees and staffing costs exhibit extreme premiums above London Zone 2 benchmarks. Specifically, management fees are 161.0% above the median, while staffing costs show a dual failure of lack of evidence and extreme market variance. Total market variance for tested management items exceeds £1,000,000 across the estate.",
            marketItemsAboveMarket: 2,
            marketItemsBelowMarket: 0,
            marketItemsWithinMarket: 0,
            marketKeyComparisons: [
              "Management Fee: £469.79 vs market median £180.00 (+161.0%)",
              "Wages incl. N.I (Estate Total): £1,048,144 vs sector median £46,900 per manager (+2134.8%)",
            ],
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 1001533.79,
            materialityThreshold: 1269.83,
            methodologyStandards: [
              "ISA (UK) 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA (UK) 500: Audit Evidence",
              "ISA (UK) 530: Audit Sampling",
              "RICS Service Charge Residential Management Code 2023 Section 3.2",
              "RICS Service Charge Residential Management Code 2023 Section 4.5",
            ],
            overallOpinion: "overcharges_identified",
            overallSummary:
              "This audit of London Estate (800 Units) has identified significant material overcharges totaling £17,187.80 within the management staffing costs, alongside management fees that exceed London market medians by 161.0%. The most critical finding relates to the Estate Manager's payroll, where the amount billed to leaseholders (£61,452.00) far exceeds the evidenced contractual costs and statutory contributions (£44,264.20). Furthermore, the managing agent has incorrectly calculated Employer National Insurance by failing to apply the £9,100 statutory threshold, resulting in systematic overbilling. Given the high confidence level of 92.0% and the severity of the discrepancies, immediate formal challenge and potential escalation to the First-tier Tribunal are recommended.",
            potentialSavings: 17187.8,
            propertyAddress: "London Estate (800 Units)",
            recommendedAction: "escalate_to_tribunal",
            references: [
              "ISA (UK) 500: Audit Evidence - Assessing reliability of payroll data.",
              "ISA (UK) 315: Assessing Risks of Material Misstatement - Used to target high-value staffing costs.",
              "RICS Code 3.2: Requirements for service breakdown and staffing transparency.",
              "RICS Code 4.5: Standards for cost allocation and justification to leaseholders.",
            ],
            reportGeneratedDate: "2024-05-22",
            samplingApproach:
              "Key Item Selection (ISA 530). This audit focused on the Estate Manager (EMP-001) as the highest-value payroll item, representing 5.86% of the total staffing budget, to provide a representative test of payroll accuracy and allocation integrity.",
            totalClaimedAmount: 61452,
            totalDiscrepancy: 17187.8,
            totalEvidencedAmount: 44264.2,
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXM0ttQ2FmLXhJOVRmdmRJUGx1eTYwQVk",
      },
    ],
  },
};
