export const phase2Mocks = {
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
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSHFPQ2FmUGNFLTdldmRJUGtmRFZ1QTA",
      },
      {
        status: "processing",
        data: {
          message: "Engaging with PlanningAgent to process the request...",
          arguments: {
            currency: "GBP",
            documentType: "Service Charge Budget Statement 2024",
            lineItems: [
              {
                amount: 1310.18,
                category: "Management",
                description: "Wages incl. N.I",
              },
              {
                amount: 16.29,
                category: "Management",
                description: "Office Costs (incl. IT)",
              },
              {
                amount: 0,
                category: "Management",
                description:
                  "Office / Concierge Space Service Charge Contribution",
              },
              { amount: 17.2, category: "Management", description: "Training" },
              {
                amount: 15.92,
                category: "Management",
                description: "Uniforms",
              },
              {
                amount: 40.81,
                category: "Management",
                description: "Introductory Fee",
              },
              {
                amount: 998.84,
                category: "Utilities",
                description: "Electricity",
              },
              {
                amount: 3,
                category: "Utilities",
                description: "Telephone & Internet",
              },
              {
                amount: 4.97,
                category: "Utilities",
                description: "Water (Common Areas)",
              },
              {
                amount: 0,
                category: "Maintenance",
                description: "CONTRACTS, MAINTENANCE AND SERVICES",
              },
              {
                amount: 46.95,
                category: "Maintenance",
                description: "BMU Maintenance and Testing",
              },
              {
                amount: 0,
                category: "Maintenance",
                description: "Car park costs contribution",
              },
              {
                amount: 15.68,
                category: "Maintenance",
                description: "CCTV & Access Control Maintenance",
              },
              {
                amount: 13.12,
                category: "Cleaning",
                description: "Cleaning: Materials and Light Bulbs",
              },
              {
                amount: 206.02,
                category: "Cleaning",
                description: "Cleaning: Windows & Façade",
              },
              {
                amount: 13.28,
                category: "Cleaning",
                description: "Communal Floor Cleaning",
              },
              {
                amount: 80.07,
                category: "Maintenance",
                description: "Communal Heating System Maintenance",
              },
              {
                amount: 18.71,
                category: "Maintenance",
                description: "Door Entry System Maintenance",
              },
              {
                amount: 18.63,
                category: "Maintenance",
                description: "Drainage Contract & Maintenance",
              },
              {
                amount: 2.4,
                category: "Maintenance",
                description:
                  "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
              },
              {
                amount: 1.92,
                category: "Maintenance",
                description: "Pest control costs",
              },
              {
                amount: 144.84,
                category: "Maintenance",
                description: "Façade sliding doors",
              },
              {
                amount: 72.42,
                category: "Maintenance",
                description: "Façade MaintenanceContract",
              },
              {
                amount: 37.69,
                category: "Maintenance",
                description: "Fire & Smoke Systems Maintenance",
              },
              {
                amount: 12,
                category: "Repairs",
                description:
                  "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
              },
              {
                amount: 24.14,
                category: "Repairs",
                description:
                  "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
              },
              {
                amount: 27.32,
                category: "Repairs",
                description: "General Repairs & Maintenance",
              },
              {
                amount: 0,
                category: "Other",
                description:
                  "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
              },
              {
                amount: 14.4,
                category: "Gardening",
                description: "Landscape Maintenance - Estate",
              },
              {
                amount: 145.14,
                category: "Maintenance",
                description: "Lift Maintenance & Repairs",
              },
              {
                amount: 0.82,
                category: "Utilities",
                description: "Lift Telephone",
              },
              {
                amount: 1.17,
                category: "Maintenance",
                description: "Lightning Protection System Maintenance",
              },
              {
                amount: 653.88,
                category: "Maintenance",
                description: "Mechanical & Electrical Plant Maintenance",
              },
              {
                amount: 0,
                category: "Maintenance",
                description:
                  "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
              },
              {
                amount: 17.89,
                category: "Maintenance",
                description: "Play Area Maintenance and Inspections",
              },
              {
                amount: 6,
                category: "Cleaning",
                description: "Refuse Removal Costs",
              },
              {
                amount: 20.49,
                category: "Other",
                description: "Community Events",
              },
              {
                amount: 52.92,
                category: "Maintenance",
                description: "Storm Water Outlet",
              },
              {
                amount: 15.09,
                category: "Maintenance",
                description: "Television System Rental & Maintenance",
              },
              {
                amount: 2.16,
                category: "Management",
                description: "Travel Plan Costs",
              },
              {
                amount: 0,
                category: "Maintenance",
                description: "Level 1 Maintenance",
              },
              {
                amount: 59.49,
                category: "Maintenance",
                description: "Level 27 Maintenance",
              },
              {
                amount: 0,
                category: "Maintenance",
                description: "Level 56 Maintenance",
              },
              {
                amount: 0,
                category: "Maintenance",
                description: "Level 75 Maintenance",
              },
              {
                amount: 1089.82,
                category: "Insurance",
                description:
                  "Buildings (incl. Communal Contents, Terrorism, Liability)",
              },
              {
                amount: 47.31,
                category: "Insurance",
                description: "Engineering",
              },
              {
                amount: 12.44,
                category: "Other",
                description: "Building Safety Act Costs",
              },
              {
                amount: 7.2,
                category: "Other",
                description: "Golden Thread Documentation",
              },
              { amount: 7.2, category: "Other", description: "Safety Report" },
              {
                amount: 52.11,
                category: "Other",
                description: "Safety Report Case",
              },
              {
                amount: 2.81,
                category: "Maintenance",
                description: "Fire Fightning Equipment Check",
              },
              {
                amount: 32.13,
                category: "Maintenance",
                description: "Apartment Door Inspection",
              },
              {
                amount: 0.28,
                category: "Maintenance",
                description: "Digital Tracking Inspection",
              },
              {
                amount: 6.21,
                category: "Management",
                description: "Audit Fee",
              },
              {
                amount: 12.03,
                category: "Management",
                description: "Health and Safety Statutory Inspections",
              },
              {
                amount: 42.65,
                category: "Management",
                description: "Building Safety Act Fee",
              },
              {
                amount: 469.79,
                category: "Management",
                description: "Management Fee",
              },
              { amount: 132.99, category: "Other", description: "Reserves" },
            ],
            totalAmount: 6046.82,
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNUtPQ2FaUDdJZHVYa2RVUGlZZURrQWM",
      },
      {
        status: "processing",
        data: {
          message: "PlanningAgent has completed. Analysing the results...",
          agentResult: {
            threshold: 1269.8321999999998,
            thresholdPercentage: 0.21,
            flaggedItems: [
              {
                amount: 1310.18,
                category: "Management",
                description: "Wages incl. N.I",
              },
            ],
            rationale:
              "Management fees are particularly sensitive to leaseholders \n(primary users) who focus on this component as representing the \nmanaging agent's margin. Per RICS Code best practice, management \nfees should not exceed 15% of total charges, making smaller \nvariations significant to user decisions.",
            requiredListings: [
              {
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, including transaction-level payroll data, employer tax contributions, and site-specific allocation percentages.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                rationale: {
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
                },
                timeframe: { startDate: "2023-01-01", endDate: "2023-12-31" },
                exampleFormat:
                  "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
                productionScalingNote:
                  "In a production environment, this request would be decomposed into three distinct listings: 1) Anonymized Payroll Transaction Ledger (for Accuracy), 2) Staffing Allocation Matrix (for Allocation/RICS compliance), and 3) A Statutory Contribution Reconciliation (for NI/Pension verification).",
              },
            ],
            productionScalingNote:
              "The system identifies flagged items and consolidates audit requirements into comprehensive schedules during the demo. In full production, these are split into specialized granular listings mapped to specific sub-ledgers (e.g., separating payroll transactions from the allocation logic documents) to facilitate automated reconciliation and bulk sampling across multiple properties.",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXNUtPQ2FaUDdJZHVYa2RVUGlZZURrQWM",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXOGFPQ2FZX3RQUEdHbnNFUGdyU2RxUWM",
      },
      {
        status: "processing",
        data: { message: "Processing complete. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXLXFPQ2FadjVLcE95a2RVUHBOU05vUU0",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "Risk assessment complete. 'Wages incl. N.I' (GBP 1,310.18) has exceeded the materiality threshold of GBP 1,269.83 and requires a detailed listing for investigation.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Determine audit standards and evidence requirements for flagged items",
          progress: {
            steps: [
              {
                id: "extraction",
                label: "Data Extraction",
                status: "completed",
              },
              { id: "assessment", label: "Risk Assessment", status: "current" },
              {
                id: "investigation",
                label: "Investigation & Testing",
                status: "pending",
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
          uiComponent: "threshold_violation_report",
          uiComponentData: {
            summary:
              "The automated risk assessment identified one significant violation of the materiality threshold requiring further investigation.",
            thresholdAmount: 1269.8322,
            threshold: 0.21,
            thresholdRationale:
              "Management fees are particularly sensitive to leaseholders (primary users) who focus on this component as representing the managing agent's margin. Per RICS Code best practice, management fees should not exceed 15% of total charges, making smaller variations significant to user decisions.",
            violations: [
              {
                category: "Management",
                name: "Wages incl. N.I",
                amount: 1310.18,
              },
            ],
            detailedListings: [
              {
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, including transaction-level payroll data, employer tax contributions, and site-specific allocation percentages.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                rationale:
                  "Personnel costs are often high-risk in residential management due to complex allocation across portfolios. A single schedule capturing both the total cost and the methodology for assigning a portion to this specific property is essential to verify that only site-specific labor is being charged.",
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
                timeframe: "2023-01-01 to 2023-12-31",
                exampleFormat:
                  "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
              },
            ],
            productionScalingNote:
              "The system identifies flagged items and consolidates audit requirements into comprehensive schedules during the demo. In full production, these are split into specialized granular listings mapped to specific sub-ledgers (e.g., separating payroll transactions from the allocation logic documents) to facilitate automated reconciliation and bulk sampling across multiple properties.",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXLXFPQ2FadjVLcE95a2RVUHBOU05vUU0",
      },
    ],
  },
};
