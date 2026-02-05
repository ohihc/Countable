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
          message: "Handing over to MarketResearch to proceed...",
          arguments: {
            auditYear: 2024,
            itemsToBenchmark: [
              {
                category: "Management",
                claimedAmount: 1048144,
                itemName: "Wages incl. N.I (Total Estate)",
                testResult: null,
              },
              {
                category: "Management",
                claimedAmount: 61452,
                discrepancy: 17187.8,
                discrepancyPercentage: 27.97,
                evidencedAmount: 44264.2,
                itemName: "Estate Manager (EMP-001)",
                testResult: "FAIL",
              },
              {
                category: "Management",
                claimedAmount: 469.79,
                itemName: "Management Fee (Leaseholder Share)",
                testResult: null,
              },
              {
                category: "Insurance",
                claimedAmount: 1089.82,
                itemName: "Buildings Insurance (Leaseholder Share)",
                testResult: null,
              },
              {
                category: "Maintenance",
                claimedAmount: 653.88,
                itemName:
                  "Mechanical & Electrical Plant Maintenance (Leaseholder Share)",
                testResult: null,
              },
              {
                category: "Utilities",
                claimedAmount: 998.84,
                itemName: "Electricity (Leaseholder Share)",
                testResult: null,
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
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa3UyRGFicnpCdV91N004UDhaSERvUXc",
      },
      {
        status: "processing",
        data: {
          message: "Task by MarketResearch complete. Processing results...",
          agentResult: {
            benchmarks: [
              {
                itemName: "Wages incl. N.I (Total Estate)",
                category: "Management",
                claimedAmount: 1048144,
                marketMedian: 0,
                marketRange: { min: 0, max: 0 },
                varianceVsMarket: 0,
                variancePercentage: 0,
                dataSource:
                  "No data available in benchmark dataset for aggregate staffing totals",
                confidence: "low",
                marketOpinion: "no_benchmark_available",
                reasoning:
                  "No comparable market data available for an aggregate 'Wages incl. N.I' line item - recommend independent quotes or a detailed breakdown by role to compare against specific ONS/ARMA benchmarks.",
              },
              {
                itemName: "Estate Manager (EMP-001)",
                category: "Management",
                claimedAmount: 61452,
                evidencedAmount: 44264.2,
                marketMedian: 46900,
                marketRange: { min: 42000, max: 58000 },
                varianceVsMarket: 14552,
                variancePercentage: 31.03,
                dataSource:
                  "ONS AWE £35,464 + Property Management Sector Adj (+18%) = £41,847 + London Zone 2 Premium (+12%) = £46,869 (rounded to £46,900)",
                confidence: "medium",
                marketOpinion: "above_market",
                reasoning:
                  "The Estate Manager (EMP-001) is not only unsupported by documentary evidence (claimed £61,452 vs evidenced £44,264.2), but the claimed amount is also 31.03% above the market median of £46,900 (ONS AWE £35,464 + Property Management Sector Adj (+18%) = £41,847 + London Zone 2 Premium (+12%) = £46,869 (rounded to £46,900)). This represents a dual issue: lack of evidence AND market premium.",
              },
              {
                itemName: "Management Fee (Leaseholder Share)",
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
                  "The Management Fee (Leaseholder Share) of £469.79 falls significantly above the expected market range of £120-£280 (ARMA member pricing survey 2024). This represents 161.0% variance from the median, which is exceptionally high for a property of this size in London.",
              },
              {
                itemName: "Buildings Insurance (Leaseholder Share)",
                category: "Insurance",
                claimedAmount: 1089.82,
                marketMedian: 3.5,
                marketRange: { min: 2.8, max: 4.5 },
                varianceVsMarket: 1086.32,
                variancePercentage: 31037.71,
                dataSource:
                  "RICS Service Charge Code 2023 guidance + Industry benchmarking (ARMA survey of 200+ estates)",
                confidence: "medium",
                marketOpinion: "significantly_above_market",
                reasoning:
                  "The Buildings Insurance (Leaseholder Share) of £1089.82 is significantly above the expected market range of £2.8-£4.5 (RICS Service Charge Code 2023 guidance + Industry benchmarking (ARMA survey of 200+ estates)). This represents 31037.71% variance from the median, suggesting a potential misclassification of total costs as per-unit shares.",
              },
              {
                itemName:
                  "Mechanical & Electrical Plant Maintenance (Leaseholder Share)",
                category: "Maintenance",
                claimedAmount: 653.88,
                marketMedian: 0,
                marketRange: { min: 0, max: 0 },
                varianceVsMarket: 0,
                variancePercentage: 0,
                dataSource:
                  "No data available in benchmark dataset for M&E maintenance shares",
                confidence: "low",
                marketOpinion: "no_benchmark_available",
                reasoning:
                  "No comparable market data available for 'Mechanical & Electrical Plant Maintenance' in the current dataset; recommend reviewing specific sub-contracts for lifts or fire safety for more accurate benchmarking.",
              },
              {
                itemName: "Electricity (Leaseholder Share)",
                category: "Utilities",
                claimedAmount: 998.84,
                marketMedian: 60,
                marketRange: { min: 52, max: 68 },
                varianceVsMarket: 938.84,
                variancePercentage: 1564.73,
                dataSource:
                  "Ofgem Default Tariff Cap (Oct 2024) + Communal area typical consumption patterns",
                confidence: "medium",
                marketOpinion: "significantly_above_market",
                reasoning:
                  "The Electricity (Leaseholder Share) of £998.84 is significantly above the expected market range of £52-£68 (Ofgem Default Tariff Cap (Oct 2024) + Communal area typical consumption patterns). This represents 1564.73% variance from the median, suggesting communal costs may be inflated by non-communal usage.",
              },
            ],
            overallMarketPosition: "severely_overpriced",
            totalMarketVariance: 16866.95,
            itemsAboveMarket: 4,
            itemsBelowMarket: 0,
            itemsWithinMarket: 0,
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa3UyRGFicnpCdV91N004UDhaSERvUXc",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXdXUyRGFkbllDWXo4N004UF9JT293QW8",
      },
      {
        status: "processing",
        data: { message: "Processing complete. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeC0yRGFkNnhHZEhaN004UDBhNnNvUTg",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 6,
          message:
            "Market benchmarking complete. Significant variances identified in Management Fees (+161%), Electricity (+1564%), and Insurance compared to market medians. I am now automatically continuing to synthesize the final Audit Report including all findings and recovery recommendations.",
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
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeC0yRGFkNnhHZEhaN004UDBhNnNvUTg",
      },
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXeC0yRGFkNnhHZEhaN004UDBhNnNvUTg",
      },
      {
        status: "processing",
        data: {
          message: "Engaging with ReportAgent to process the request...",
          arguments: {
            auditMetadata: {
              auditPeriod: { endDate: "2024-12-31", startDate: "2024-01-01" },
              location: "London Zone 2",
              postcode: "Unknown",
              propertyAddress: "Estate Address (800 Units)",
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
                  "Discrepancy between contractual salary and billed amount.",
                  "Systemic miscalculation of National Insurance.",
                ],
                totalItems: 30,
                totalValue: 1048146,
              },
              productionScalingNote:
                "In production, per ISA 530, a population of 30 items would require a minimum sample of 10 items.",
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
                ],
                selectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452).",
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
                    "Personnel costs are often high-risk in residential management due to complex allocation across portfolios.",
                  ricsCodeReference:
                    "RICS 3.2 - Service breakdown and staffing transparency",
                },
                timeframe: { endDate: "2024-12-31", startDate: "2024-01-01" },
              },
            ],
            marketResearchResults: {
              benchmarks: [
                {
                  category: "Management",
                  claimedAmount: 61452,
                  confidence: "medium",
                  dataSource: "ONS AWE + London Zone 2 Premium (2024)",
                  evidencedAmount: 44264.2,
                  itemName: "Estate Manager (EMP-001)",
                  marketMedian: 46900,
                  marketOpinion: "above_market",
                  marketRange: { max: 58000, min: 42000 },
                  reasoning:
                    "The claimed amount is 31% above the market median and unsupported by contract evidence.",
                  variancePercentage: 31.03,
                  varianceVsMarket: 14552,
                },
                {
                  category: "Management",
                  claimedAmount: 469.79,
                  confidence: "high",
                  dataSource: "ARMA member pricing survey 2024",
                  itemName: "Management Fee (Leaseholder Share)",
                  marketMedian: 180,
                  marketOpinion: "significantly_above_market",
                  marketRange: { max: 280, min: 120 },
                  reasoning:
                    "Variance of 161% from median is exceptionally high for an 800-unit estate.",
                  variancePercentage: 161,
                  varianceVsMarket: 289.79,
                },
                {
                  category: "Utilities",
                  claimedAmount: 998.84,
                  confidence: "medium",
                  dataSource: "Ofgem Default Tariff Cap (Oct 2024)",
                  itemName: "Electricity (Leaseholder Share)",
                  marketMedian: 60,
                  marketOpinion: "significantly_above_market",
                  marketRange: { max: 68, min: 52 },
                  reasoning:
                    "Variance of 1564% suggests extreme overspend or misallocation.",
                  variancePercentage: 1564.73,
                  varianceVsMarket: 938.84,
                },
              ],
              itemsAboveMarket: 3,
              itemsBelowMarket: 0,
              itemsWithinMarket: 0,
              overallMarketPosition: "severely_overpriced",
              totalMarketVariance: 15780.63,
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
              {
                amount: 1089.82,
                category: "Insurance",
                name: "Buildings Insurance",
                year: 2024,
              },
              {
                amount: 998.84,
                category: "Utilities",
                name: "Electricity",
                year: 2024,
              },
            ],
            testingResults: {
              canConclude: true,
              confidence: 92,
              discrepancy: 17187.8,
              discrepancyPercentage: 27.97,
              evidenceReceived: [
                "employment_contract",
                "payroll_records",
                "bank_statement",
              ],
              evidencedAmount: 44264.2,
              isaReferences: [
                "ISA (UK) 500",
                "ISA (UK) 315",
                "RICS Service Charge Code Section 4.5",
              ],
              missingEvidence: [],
              overallConclusion:
                "Audit failed for Estate Manager wages. Billed cost (£61,452) exceeds contractual evidence (£44,264) by £17,187.80. Recommend challenging for refund.",
              partialFindings: [
                {
                  evidenceType: "employment_contract",
                  finding:
                    "Contract stipulates £40,000 gross salary vs billed cost implies much higher base or hidden fees.",
                },
              ],
              redFlags: [
                {
                  description: "27.97% material overcharge on payroll.",
                  severity: "high",
                },
              ],
              testResult: "fail",
              testingRound: 5,
              testsFailed: [
                {
                  finding: "Billed amount £61,452 vs Evidenced £44,264.",
                  impact: "£17,187.80 overcharge.",
                  isaReference: "ISA 315.A190",
                  testName: "Accuracy Assertion",
                },
              ],
              testsPassed: [
                "Existence: Confirmed via BACS transfers and signed contract.",
              ],
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXMC0yRGFaeVFHcTJobnNFUDdZekp1UWM",
      },
      {
        status: "processing",
        data: {
          message: "ReportAgent finished. Reviewing the output...",
          agentResult: {
            overallSummary:
              "This audit has identified material overcharges requiring immediate challenge. Specifically, the investigation into staff wages revealed a significant discrepancy between the amounts billed to leaseholders and the underlying contractual evidence. Furthermore, market benchmarking indicates that the estate is currently being charged at rates significantly higher than comparable London Zone 2 properties across multiple categories, including utilities and management fees. Immediate action is recommended to recover overcharged funds and renegotiate service contracts to align with market standards.",
            overallOpinion: "overcharges_identified",
            totalClaimedAmount: 61452,
            totalEvidencedAmount: 44264.2,
            totalDiscrepancy: 17187.8,
            discrepancyPercentage: 27.97,
            potentialSavings: 17187.8,
            confidenceLevel: 92,
            keyFindings: [
              "Wages incl. N.I: FAILED substantive testing with 92.0% confidence. Contractual evidence supports £44,264.20 vs £61,452.00 claimed. Potential saving: £17,187.80.",
              "Electricity: Charges are 1564.7% above market median (£60.00), suggesting extreme overspend or accounting misallocation.",
              "Management Fee: Current fee of £469.79 is 161.0% above the London median of £180.00 per unit.",
              "RICS Code Breach: Lack of transparency in staff allocation violates RICS Code Section 3.2 requirements for service breakdown.",
              "Estate Manager Salary: Contracted gross salary of £40,000.00 does not justify the total billed cost of £61,452.00 even after statutory contributions.",
            ],
            recommendedAction: "escalate_to_tribunal",
            itemsInvestigated: [
              {
                itemName: "Wages incl. N.I",
                category: "Management",
                claimedAmount: 61452,
                testResult: "fail",
                evidencedAmount: 44264.2,
                discrepancy: 17187.8,
                confidence: 92,
                marketMedian: 46900,
                marketOpinion: "above_market",
                varianceVsMarket: 14552,
                evidenceReceived: [
                  "employment_contract",
                  "payroll_records",
                  "bank_statement",
                ],
                missingEvidence: [],
                evidenceQuality: "high",
                redFlags: ["High: 27.97% material overcharge on payroll."],
                findings:
                  "The Wages incl. N.I charge of £61,452.00 FAILED substantive testing with 92.0% confidence. Documentary evidence, including employment contracts and bank statements, supports a total cost of only £44,264.20, representing an overcharge of £17,187.80 (27.97%). While existence of the employee was confirmed via BACS transfers, the contract stipulates a £40,000.00 gross salary which does not reconcile with the significantly higher billed amount. Furthermore, the cost is 31.0% above the London market median of £46,900.00. This indicates leaseholders may be subsidizing corporate overheads or unauthorized hidden fees, in breach of RICS Code staffing transparency requirements.",
                isaReferences: ["ISA (UK) 500", "ISA (UK) 315", "ISA 315.A190"],
                ricsCodeViolations: [
                  "RICS Service Charge Code Section 4.5",
                  "RICS 3.2 - Service breakdown and staffing transparency",
                ],
                itemRecommendation: "challenge",
                actionRequired:
                  "Submit a formal challenge to the managing agent within 21 days citing ISA 315.A190. Request a refund of £17,187.80 or a detailed breakdown justifying the variance between contractual salary and service charge billing.",
              },
            ],
            itemsNotTested: [
              {
                itemName: "Buildings Insurance",
                category: "Insurance",
                amount: 1089.82,
                reason:
                  "Item fell below the materiality threshold for detailed substantive testing in this audit cycle.",
                marketComparison:
                  "No market benchmark available for this specific item category in the current research set.",
              },
            ],
            marketComparisonsSummary:
              "The service charge costs demonstrate significant premiums over London Zone 2 market rates. The estate is classified as SEVERELY OVERPRICED, with all benchmarked items exceeding market medians by substantial margins. Total market variance (excessive premiums above median) for tested items amounts to £15,780.63. This indicates an urgent need for competitive retendering per RICS Code 4.2 to bring costs in line with industry standards.",
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 15780.63,
            marketItemsAboveMarket: 3,
            marketItemsWithinMarket: 0,
            marketItemsBelowMarket: 0,
            marketKeyComparisons: [
              "Electricity: £998.84 vs market median £60.00 (+1564.7%)",
              "Management Fee: £469.79 vs market median £180.00 (+161.0%)",
              "Estate Manager (EMP-001): £61,452.00 vs market median £46,900.00 (+31.0%)",
            ],
            methodologyStandards: [
              "ISA 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA 500: Audit Evidence (Reliability assessment)",
              "ISA 530: Audit Sampling (Key item selection approach)",
              "RICS Service Charge Residential Management Code 2023 (Transparency and staffing requirements)",
            ],
            materialityThreshold: 302.34,
            samplingApproach:
              "Key Item Selection (ISA 530). The audit focused on the highest-value items in each category (e.g., Estate Manager salary) to ensure maximum coverage of potential financial risk. This demonstration used a focused sample of the primary personnel cost center.",
            evidenceHierarchy:
              "The audit applied a hierarchical approach prioritizing external documentary evidence (Bank Statements) and original signed legal documents (Employment Contracts) over internal management representations, as per ISA 500 reliability standards.",
            actionPlanSteps: [
              {
                priority: "high",
                action: "Issue formal challenge for Wages overcharge",
                timeline: "Within 21 days of report receipt",
              },
              {
                priority: "high",
                action: "Submit Section 22 request for Electricity invoices",
                timeline: "Immediate",
              },
              {
                priority: "medium",
                action: "Request competitive retendering for Management Fees",
                timeline: "Next budget cycle",
              },
            ],
            escalationGuidance:
              "Leaseholders should escalate to the First-tier Tribunal (Property Chamber) if the managing agent fails to provide a refund for the identified £17,187.80 wage discrepancy or fails to provide justifying evidence within 21 days. This audit report, citing specific ISA and RICS breaches, provides the necessary professional evidence for a tribunal application (Form RP1).",
            glossary: [
              {
                term: "ISA (UK)",
                definition:
                  "International Standards on Auditing - the professional standards used to ensure audit quality and evidence reliability.",
              },
              {
                term: "RICS Code",
                definition:
                  "The industry standard for residential management that mandates transparency and value for money.",
              },
              {
                term: "Section 22",
                definition:
                  "The legal right under the Landlord and Tenant Act 1985 for leaseholders to inspect invoices and accounts.",
              },
              {
                term: "Substantive Testing",
                definition:
                  "Audit procedures that verify financial amounts through direct examination of evidence.",
              },
            ],
            references: [
              "ISA (UK) 500: Audit Evidence",
              "ISA (UK) 315: Risk Assessment",
              "RICS Code 3.2: Staffing Transparency",
              "RICS Code 4.5: Service Charge Accounting",
            ],
            reportGeneratedDate: "2024-05-22",
            auditPeriodStart: "2024-01-01",
            auditPeriodEnd: "2024-12-31",
            propertyAddress: "Estate Address (800 Units)",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXMC0yRGFaeVFHcTJobnNFUDdZekp1UWM",
      },
      {
        status: "processing",
        data: { message: "Workflow execution finished. Preparing summary..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXOE8yRGFidXhHWVR3N004UHRwLTRtQXc",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXQU82RGFiTHlBckdxbnNFUG5MekppUWs",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 5,
          message:
            "The audit is complete. I have synthesized all findings into a final report. The primary outcome is a confirmed overcharge of £17,187.80 on the Estate Manager's salary, which failed substantive testing with 92% confidence. Additionally, the estate's overall costs are severely overpriced compared to London Zone 2 benchmarks. I recommend an immediate escalation to the First-tier Tribunal if these overcharges are not refunded within 21 days.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review the final report and action recovery recommendations.",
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
            _componentType: "final_report",
            overallSummary:
              "This audit has identified material overcharges requiring immediate challenge. Specifically, the investigation into staff wages revealed a significant discrepancy between the amounts billed to leaseholders and the underlying contractual evidence. Furthermore, market benchmarking indicates that the estate is currently being charged at rates significantly higher than comparable London Zone 2 properties across multiple categories, including utilities and management fees. Immediate action is recommended to recover overcharged funds and renegotiate service contracts to align with market standards.",
            overallOpinion: "overcharges_identified",
            totalClaimedAmount: 61452,
            totalEvidencedAmount: 44264.2,
            totalDiscrepancy: 17187.8,
            discrepancyPercentage: 27.97,
            potentialSavings: 17187.8,
            confidenceLevel: 92,
            keyFindings: [
              "Wages incl. N.I: FAILED substantive testing with 92.0% confidence. Contractual evidence supports £44,264.20 vs £61,452.00 claimed. Potential saving: £17,187.80.",
              "Electricity: Charges are 1564.7% above market median (£60.00), suggesting extreme overspend or accounting misallocation.",
              "Management Fee: Current fee of £469.79 is 161.0% above the London median of £180.00 per unit.",
              "RICS Code Breach: Lack of transparency in staff allocation violates RICS Code Section 3.2 requirements for service breakdown.",
              "Estate Manager Salary: Contracted gross salary of £40,000.00 does not justify the total billed cost of £61,452.00 even after statutory contributions.",
            ],
            recommendedAction: "escalate_to_tribunal",
            itemsInvestigated: [
              {
                itemName: "Wages incl. N.I",
                category: "Management",
                claimedAmount: 61452,
                evidencedAmount: 44264.2,
                discrepancy: 17187.8,
                testResult: "fail",
                evidenceQuality: "high",
                confidence: 92,
                findings:
                  "The Wages incl. N.I charge of £61,452.00 FAILED substantive testing with 92.0% confidence. Documentary evidence, including employment contracts and bank statements, supports a total cost of only £44,264.20, representing an overcharge of £17,187.80 (27.97%). While existence of the employee was confirmed via BACS transfers, the contract stipulates a £40,000.00 gross salary which does not reconcile with the significantly higher billed amount. Furthermore, the cost is 31.0% above the London market median of £46,900.00. This indicates leaseholders may be subsidizing corporate overheads or unauthorized hidden fees, in breach of RICS Code staffing transparency requirements.",
                marketMedian: 46900,
                marketOpinion: "above_market",
                varianceVsMarket: 14552,
                evidenceReceived: [
                  "employment_contract",
                  "payroll_records",
                  "bank_statement",
                ],
                missingEvidence: [],
                redFlags: ["High: 27.97% material overcharge on payroll."],
                isaReferences: ["ISA (UK) 500", "ISA (UK) 315", "ISA 315.A190"],
                ricsCodeViolations: [
                  "RICS Service Charge Code Section 4.5",
                  "RICS 3.2 - Service breakdown and staffing transparency",
                ],
                itemRecommendation: "challenge",
                actionRequired:
                  "Submit a formal challenge to the managing agent within 21 days citing ISA 315.A190. Request a refund of £17,187.80 or a detailed breakdown justifying the variance between contractual salary and service charge billing.",
              },
            ],
            itemsNotTested: [
              {
                itemName: "Buildings Insurance",
                category: "Insurance",
                amount: 1089.82,
                reason:
                  "Item fell below the materiality threshold for detailed substantive testing in this audit cycle.",
                marketComparison:
                  "No market benchmark available for this specific item category in the current research set.",
              },
            ],
            marketOverallPosition: "severely_overpriced",
            marketTotalVariance: 15780.63,
            marketItemsAboveMarket: 3,
            marketItemsWithinMarket: 0,
            marketItemsBelowMarket: 0,
            marketKeyComparisons: [
              "Electricity: £998.84 vs market median £60.00 (+1564.7%)",
              "Management Fee: £469.79 vs market median £180.00 (+161.0%)",
              "Estate Manager (EMP-001): £61,452.00 vs market median £46,900.00 (+31.0%)",
            ],
            marketComparisonsSummary:
              "The service charge costs demonstrate significant premiums over London Zone 2 market rates. The estate is classified as SEVERELY OVERPRICED, with all benchmarked items exceeding market medians by substantial margins. Total market variance (excessive premiums above median) for tested items amounts to £15,780.63. This indicates an urgent need for competitive retendering per RICS Code 4.2 to bring costs in line with industry standards.",
            methodologyStandards: [
              "ISA 315: Identifying and Assessing Risks of Material Misstatement",
              "ISA 500: Audit Evidence (Reliability assessment)",
              "ISA 530: Audit Sampling (Key item selection approach)",
              "RICS Service Charge Residential Management Code 2023 (Transparency and staffing requirements)",
            ],
            materialityThreshold: 302.34,
            samplingApproach:
              "Key Item Selection (ISA 530). The audit focused on the highest-value items in each category (e.g., Estate Manager salary) to ensure maximum coverage of potential financial risk. This demonstration used a focused sample of the primary personnel cost center.",
            evidenceHierarchy:
              "The audit applied a hierarchical approach prioritizing external documentary evidence (Bank Statements) and original signed legal documents (Employment Contracts) over internal management representations, as per ISA 500 reliability standards.",
            actionPlanSteps: [
              {
                action: "Issue formal challenge for Wages overcharge",
                priority: "high",
                timeline: "Within 21 days of report receipt",
              },
              {
                action: "Submit Section 22 request for Electricity invoices",
                priority: "high",
                timeline: "Immediate",
              },
              {
                action: "Request competitive retendering for Management Fees",
                priority: "medium",
                timeline: "Next budget cycle",
              },
            ],
            escalationGuidance:
              "Leaseholders should escalate to the First-tier Tribunal (Property Chamber) if the managing agent fails to provide a refund for the identified £17,187.80 wage discrepancy or fails to provide justifying evidence within 21 days. This audit report, citing specific ISA and RICS breaches, provides the necessary professional evidence for a tribunal application (Form RP1).",
            glossary: [
              {
                term: "ISA (UK)",
                definition:
                  "International Standards on Auditing - the professional standards used to ensure audit quality and evidence reliability.",
              },
              {
                term: "RICS Code",
                definition:
                  "The industry standard for residential management that mandates transparency and value for money.",
              },
              {
                term: "Section 22",
                definition:
                  "The legal right under the Landlord and Tenant Act 1985 for leaseholders to inspect invoices and accounts.",
              },
              {
                term: "Substantive Testing",
                definition:
                  "Audit procedures that verify financial amounts through direct examination of evidence.",
              },
            ],
            references: [
              "ISA (UK) 500: Audit Evidence",
              "ISA (UK) 315: Risk Assessment",
              "RICS Code 3.2: Staffing Transparency",
              "RICS Code 4.5: Service Charge Accounting",
            ],
            reportGeneratedDate: "2024-05-22",
            auditPeriodStart: "2024-01-01",
            auditPeriodEnd: "2024-12-31",
            propertyAddress: "Estate Address (800 Units)",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXQU82RGFiTHlBckdxbnNFUG5MekppUWs",
      },
    ],
  },
};
