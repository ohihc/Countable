export const phase6Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-26T00:06:54.051Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYzZ0MmFkVGVCUE9Ea2RVUDBacmJtQXc",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: MarketResearch...",
          arguments: {
            evidenceDocuments: [
              {
                items: [
                  {
                    documentType: "Payslip",
                    item: "Estate Manager pay slip for June 2024",
                    timeframe: {
                      endDate: "2024-06-30",
                      startDate: "2024-06-01",
                    },
                  },
                ],
              },
            ],
            flaggedItems: [
              {
                amount: 1310.18,
                category: "Management",
                name: "Wages incl. N.I",
                year: 2024,
              },
            ],
            statementItems: [
              {
                amount: 1310.18,
                category: "Management",
                name: "Wages incl. N.I",
                year: 2024,
              },
              {
                amount: 16.29,
                category: "Management",
                name: "Office Costs (incl. IT)",
                year: 2024,
              },
              {
                amount: 0,
                category: "Other",
                name: "Office / Concierge Space Service Charge Contribution",
                year: 2024,
              },
              {
                amount: 17.2,
                category: "Other",
                name: "Training",
                year: 2024,
              },
              {
                amount: 15.92,
                category: "Other",
                name: "Uniforms",
                year: 2024,
              },
              {
                amount: 40.81,
                category: "Management",
                name: "Introductory Fee",
                year: 2024,
              },
              {
                amount: 998.84,
                category: "Utilities",
                name: "Electricity",
                year: 2024,
              },
              {
                amount: 3,
                category: "Utilities",
                name: "Telephone & Internet",
                year: 2024,
              },
              {
                amount: 4.97,
                category: "Utilities",
                name: "Water (Common Areas)",
                year: 2024,
              },
              {
                amount: 46.95,
                category: "Maintenance",
                name: "BMU Maintenance and Testing",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Car park costs contribution",
                year: 2024,
              },
              {
                amount: 15.68,
                category: "Maintenance",
                name: "CCTV & Access Control Maintenance",
                year: 2024,
              },
              {
                amount: 13.12,
                category: "Cleaning",
                name: "Cleaning: Materials and Light Bulbs",
                year: 2024,
              },
              {
                amount: 206.02,
                category: "Cleaning",
                name: "Cleaning: Windows & Façade",
                year: 2024,
              },
              {
                amount: 13.28,
                category: "Cleaning",
                name: "Communal Floor Cleaning",
                year: 2024,
              },
              {
                amount: 80.07,
                category: "Maintenance",
                name: "Communal Heating System Maintenance",
                year: 2024,
              },
              {
                amount: 18.71,
                category: "Maintenance",
                name: "Door Entry System Maintenance",
                year: 2024,
              },
              {
                amount: 18.63,
                category: "Maintenance",
                name: "Drainage Contract & Maintenance",
                year: 2024,
              },
              {
                amount: 2.4,
                category: "Other",
                name: "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
                year: 2024,
              },
              {
                amount: 1.92,
                category: "Maintenance",
                name: "Pest control costs",
                year: 2024,
              },
              {
                amount: 144.84,
                category: "Maintenance",
                name: "Façade sliding doors",
                year: 2024,
              },
              {
                amount: 72.42,
                category: "Maintenance",
                name: "Façade MaintenanceContract",
                year: 2024,
              },
              {
                amount: 37.69,
                category: "Maintenance",
                name: "Fire & Smoke Systems Maintenance",
                year: 2024,
              },
              {
                amount: 12,
                category: "Repairs",
                name: "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
                year: 2024,
              },
              {
                amount: 24.14,
                category: "Repairs",
                name: "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
                year: 2024,
              },
              {
                amount: 27.32,
                category: "Repairs",
                name: "General Repairs & Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Other",
                name: "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
                year: 2024,
              },
              {
                amount: 14.4,
                category: "Gardening",
                name: "Landscape Maintenance - Estate",
                year: 2024,
              },
              {
                amount: 145.14,
                category: "Maintenance",
                name: "Lift Maintenance & Repairs",
                year: 2024,
              },
              {
                amount: 0.82,
                category: "Utilities",
                name: "Lift Telephone",
                year: 2024,
              },
              {
                amount: 1.17,
                category: "Maintenance",
                name: "Lightning Protection System Maintenance",
                year: 2024,
              },
              {
                amount: 653.88,
                category: "Maintenance",
                name: "Mechanical & Electrical Plant Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
                year: 2024,
              },
              {
                amount: 17.89,
                category: "Maintenance",
                name: "Play Area Maintenance and Inspections",
                year: 2024,
              },
              {
                amount: 6,
                category: "Other",
                name: "Refuse Removal Costs",
                year: 2024,
              },
              {
                amount: 20.49,
                category: "Other",
                name: "Community Events",
                year: 2024,
              },
              {
                amount: 52.92,
                category: "Maintenance",
                name: "Storm Water Outlet",
                year: 2024,
              },
              {
                amount: 15.09,
                category: "Maintenance",
                name: "Television System Rental & Maintenance",
                year: 2024,
              },
              {
                amount: 2.16,
                category: "Other",
                name: "Travel Plan Costs",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 1 Maintenance",
                year: 2024,
              },
              {
                amount: 59.49,
                category: "Maintenance",
                name: "Level 27 Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 56 Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 75 Maintenance",
                year: 2024,
              },
              {
                amount: 1089.82,
                category: "Insurance",
                name: "Buildings (incl. Communal Contents, Terrorism, Liability)",
                year: 2024,
              },
              {
                amount: 47.31,
                category: "Insurance",
                name: "Engineering",
                year: 2024,
              },
              {
                amount: 12.44,
                category: "Other",
                name: "Building Safety Act Costs",
                year: 2024,
              },
              {
                amount: 7.2,
                category: "Other",
                name: "Golden Thread Documentation",
                year: 2024,
              },
              {
                amount: 7.2,
                category: "Maintenance",
                name: "Safety Report",
                year: 2024,
              },
              {
                amount: 52.11,
                category: "Maintenance",
                name: "Safety Report Case",
                year: 2024,
              },
              {
                amount: 2.81,
                category: "Maintenance",
                name: "Fire Fightning Equipment Check",
                year: 2024,
              },
              {
                amount: 32.13,
                category: "Maintenance",
                name: "Apartment Door Inspection",
                year: 2024,
              },
              {
                amount: 0.28,
                category: "Maintenance",
                name: "Digital Tracking Inspection",
                year: 2024,
              },
              {
                amount: 6.21,
                category: "Management",
                name: "Audit Fee",
                year: 2024,
              },
              {
                amount: 12.03,
                category: "Maintenance",
                name: "Health and Safety Statutory Inspections",
                year: 2024,
              },
              {
                amount: 42.65,
                category: "Management",
                name: "Building Safety Act Fee",
                year: 2024,
              },
              {
                amount: 469.79,
                category: "Management",
                name: "Management Fee",
                year: 2024,
              },
              {
                amount: 132.99,
                category: "Other",
                name: "Reserves",
                year: 2024,
              },
            ],
          },
        },
        datetime: "2026-01-26T00:07:07.926Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXS3JCMmFkcktNOVg4dmRJUDB1M242QVU",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool MarketResearch completed, adding result to interaction...",
          agentResult: {
            inflationRates: 0.025,
            marketTrends: [
              "The property management sector is experiencing a steady growth due to increased demand for rental properties.",
              "Rising interest rates are impacting mortgage affordability, leading to a shift towards long-term rentals.",
            ],
            managementFeesComparison: {
              averageFeePercentage: 0.1,
              ourFeePercentage: 0.08,
              notes:
                "Our management fees are competitive compared to the market average.",
            },
          },
        },
        datetime: "2026-01-26T00:07:07.927Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXS3JCMmFkcktNOVg4dmRJUDB1M242QVU",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-26T00:07:20.842Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXTjdCMmFiYndQTzYxdmRJUG5KSERnQWs",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVmJCMmFkR09MSzdadmRJUHdfV3EyUTg",
        datetime: "2026-01-26T00:07:51.140Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 2,
          message:
            "Market research and benchmarking are complete. I am now synthesizing all findings into a final audit report.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal: "Synthesize findings via LearningAgent",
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
            flaggedItems: [
              {
                name: "Wages incl. N.I",
                status: "tested",
                requiredEvidence: ["Estate Manager pay slip for June 2024"],
                testResult: "Pass",
              },
            ],
          },
          uiComponent: {
            type: "none",
            data: {},
          },
        },
        datetime: "2026-01-26T00:07:51.140Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVmJCMmFkR09MSzdadmRJUHdfV3EyUTg",
      },
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-26T00:07:51.141Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVmJCMmFkR09MSzdadmRJUHdfV3EyUTg",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: LearningAgent...",
          arguments: {
            evidenceDocuments: [
              {
                items: [
                  {
                    documentType: "Payslip",
                    item: "Estate Manager pay slip for June 2024",
                    timeframe: {
                      endDate: "2024-06-30",
                      startDate: "2024-06-01",
                    },
                  },
                ],
              },
            ],
            flaggedItems: [
              {
                amount: 1310.18,
                category: "Management",
                name: "Wages incl. N.I",
                year: 2024,
              },
            ],
            marketResearchResults: [
              {
                inflationRates: 0.025,
                managementFeesComparison: {
                  averageFeePercentage: 0.1,
                  notes:
                    "Our management fees are competitive compared to the market average.",
                  ourFeePercentage: 0.08,
                },
                marketTrends: [
                  "The property management sector is experiencing a steady growth due to increased demand for rental properties.",
                  "Rising interest rates are impacting mortgage affordability, leading to a shift towards long-term rentals.",
                ],
              },
            ],
            statementItems: [
              {
                amount: 1310.18,
                category: "Management",
                name: "Wages incl. N.I",
                year: 2024,
              },
              {
                amount: 16.29,
                category: "Management",
                name: "Office Costs (incl. IT)",
                year: 2024,
              },
              {
                amount: 0,
                category: "Other",
                name: "Office / Concierge Space Service Charge Contribution",
                year: 2024,
              },
              {
                amount: 17.2,
                category: "Other",
                name: "Training",
                year: 2024,
              },
              {
                amount: 15.92,
                category: "Other",
                name: "Uniforms",
                year: 2024,
              },
              {
                amount: 40.81,
                category: "Management",
                name: "Introductory Fee",
                year: 2024,
              },
              {
                amount: 998.84,
                category: "Utilities",
                name: "Electricity",
                year: 2024,
              },
              {
                amount: 3,
                category: "Utilities",
                name: "Telephone & Internet",
                year: 2024,
              },
              {
                amount: 4.97,
                category: "Utilities",
                name: "Water (Common Areas)",
                year: 2024,
              },
              {
                amount: 46.95,
                category: "Maintenance",
                name: "BMU Maintenance and Testing",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Car park costs contribution",
                year: 2024,
              },
              {
                amount: 15.68,
                category: "Maintenance",
                name: "CCTV & Access Control Maintenance",
                year: 2024,
              },
              {
                amount: 13.12,
                category: "Cleaning",
                name: "Cleaning: Materials and Light Bulbs",
                year: 2024,
              },
              {
                amount: 206.02,
                category: "Cleaning",
                name: "Cleaning: Windows & Façade",
                year: 2024,
              },
              {
                amount: 13.28,
                category: "Cleaning",
                name: "Communal Floor Cleaning",
                year: 2024,
              },
              {
                amount: 80.07,
                category: "Maintenance",
                name: "Communal Heating System Maintenance",
                year: 2024,
              },
              {
                amount: 18.71,
                category: "Maintenance",
                name: "Door Entry System Maintenance",
                year: 2024,
              },
              {
                amount: 18.63,
                category: "Maintenance",
                name: "Drainage Contract & Maintenance",
                year: 2024,
              },
              {
                amount: 2.4,
                category: "Other",
                name: "Estate Vehicle Leasing (incl. Maintenance & Insurance)",
                year: 2024,
              },
              {
                amount: 1.92,
                category: "Maintenance",
                name: "Pest control costs",
                year: 2024,
              },
              {
                amount: 144.84,
                category: "Maintenance",
                name: "Façade sliding doors",
                year: 2024,
              },
              {
                amount: 72.42,
                category: "Maintenance",
                name: "Façade MaintenanceContract",
                year: 2024,
              },
              {
                amount: 37.69,
                category: "Maintenance",
                name: "Fire & Smoke Systems Maintenance",
                year: 2024,
              },
              {
                amount: 12,
                category: "Repairs",
                name: "General Repairs & Maintenance(Includes patrolling Sys/Weather )",
                year: 2024,
              },
              {
                amount: 24.14,
                category: "Repairs",
                name: "General Repairs & Maintenance(Includes Weather Station & windcrest) )",
                year: 2024,
              },
              {
                amount: 27.32,
                category: "Repairs",
                name: "General Repairs & Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Other",
                name: "Basement Costs (Lighting, Bicycle areas, Refuse areas)",
                year: 2024,
              },
              {
                amount: 14.4,
                category: "Gardening",
                name: "Landscape Maintenance - Estate",
                year: 2024,
              },
              {
                amount: 145.14,
                category: "Maintenance",
                name: "Lift Maintenance & Repairs",
                year: 2024,
              },
              {
                amount: 0.82,
                category: "Utilities",
                name: "Lift Telephone",
                year: 2024,
              },
              {
                amount: 1.17,
                category: "Maintenance",
                name: "Lightning Protection System Maintenance",
                year: 2024,
              },
              {
                amount: 653.88,
                category: "Maintenance",
                name: "Mechanical & Electrical Plant Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Apartment Mechanical & Electrical Plant Maintenance(inc barriers)",
                year: 2024,
              },
              {
                amount: 17.89,
                category: "Maintenance",
                name: "Play Area Maintenance and Inspections",
                year: 2024,
              },
              {
                amount: 6,
                category: "Other",
                name: "Refuse Removal Costs",
                year: 2024,
              },
              {
                amount: 20.49,
                category: "Other",
                name: "Community Events",
                year: 2024,
              },
              {
                amount: 52.92,
                category: "Maintenance",
                name: "Storm Water Outlet",
                year: 2024,
              },
              {
                amount: 15.09,
                category: "Maintenance",
                name: "Television System Rental & Maintenance",
                year: 2024,
              },
              {
                amount: 2.16,
                category: "Other",
                name: "Travel Plan Costs",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 1 Maintenance",
                year: 2024,
              },
              {
                amount: 59.49,
                category: "Maintenance",
                name: "Level 27 Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 56 Maintenance",
                year: 2024,
              },
              {
                amount: 0,
                category: "Maintenance",
                name: "Level 75 Maintenance",
                year: 2024,
              },
              {
                amount: 1089.82,
                category: "Insurance",
                name: "Buildings (incl. Communal Contents, Terrorism, Liability)",
                year: 2024,
              },
              {
                amount: 47.31,
                category: "Insurance",
                name: "Engineering",
                year: 2024,
              },
              {
                amount: 12.44,
                category: "Other",
                name: "Building Safety Act Costs",
                year: 2024,
              },
              {
                amount: 7.2,
                category: "Other",
                name: "Golden Thread Documentation",
                year: 2024,
              },
              {
                amount: 7.2,
                category: "Maintenance",
                name: "Safety Report",
                year: 2024,
              },
              {
                amount: 52.11,
                category: "Maintenance",
                name: "Safety Report Case",
                year: 2024,
              },
              {
                amount: 2.81,
                category: "Maintenance",
                name: "Fire Fightning Equipment Check",
                year: 2024,
              },
              {
                amount: 32.13,
                category: "Maintenance",
                name: "Apartment Door Inspection",
                year: 2024,
              },
              {
                amount: 0.28,
                category: "Maintenance",
                name: "Digital Tracking Inspection",
                year: 2024,
              },
              {
                amount: 6.21,
                category: "Management",
                name: "Audit Fee",
                year: 2024,
              },
              {
                amount: 12.03,
                category: "Maintenance",
                name: "Health and Safety Statutory Inspections",
                year: 2024,
              },
              {
                amount: 42.65,
                category: "Management",
                name: "Building Safety Act Fee",
                year: 2024,
              },
              {
                amount: 469.79,
                category: "Management",
                name: "Management Fee",
                year: 2024,
              },
              {
                amount: 132.99,
                category: "Other",
                name: "Reserves",
                year: 2024,
              },
            ],
            testingResults: [
              {
                name: "Estate Manager pay slip for June 2024",
                notes:
                  "Pay slip matches detailed listing item and shows correct salary and NI contributions.",
                pass: true,
                testPerformed: "Verified existence and accuracy of pay slip.",
              },
            ],
          },
        },
        datetime: "2026-01-26T00:08:05.608Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWkxCMmFZU2lIY21yeE44UDE3Nkh3UVk",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool LearningAgent completed, adding result to interaction...",
          agentResult: {
            finalAuditReport:
              "Based on the comprehensive analysis conducted throughout the audit process, including document parsing, planning, standards assessment, testing, and market research, we have compiled the following findings and recommendations: [FINAL_REPORT_PLACEHOLDER].",
          },
        },
        datetime: "2026-01-26T00:08:05.608Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWkxCMmFZU2lIY21yeE44UDE3Nkh3UVk",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-26T00:08:12.540Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYTdCMmFaZmVGLUtVeE44UHdJYlFrUWc",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYzdCMmFkRHdJNXYwdmRJUDlNS2stUWc",
        datetime: "2026-01-26T00:08:20.733Z",
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "The audit process is now complete. I have synthesized all findings, including the successful verification of 'Wages incl. N.I' and market benchmarking, into the final audit report below.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal: "Audit process completed",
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
            flaggedItems: [
              {
                name: "Wages incl. N.I",
                status: "tested",
                requiredEvidence: ["Estate Manager pay slip for June 2024"],
                testResult: "Pass",
              },
            ],
          },
          uiComponent: {
            type: "final_report",
            data: {
              reportSummary:
                "Based on the comprehensive analysis conducted throughout the audit process, including document parsing, planning, standards assessment, testing, and market research, we have compiled the following findings and recommendations: [FINAL_REPORT_PLACEHOLDER].",
              keyFindings: [
                {
                  category: "Staffing Costs",
                  finding:
                    "Wages incl. N.I was verified against the Estate Manager's June 2024 pay slip. The data is accurate and consistent with the detailed listing.",
                  status: "Pass",
                },
                {
                  category: "Market Benchmarking",
                  finding:
                    "Management fees are competitive compared to the market average.",
                  status: "Favorable",
                },
              ],
            },
          },
        },
        datetime: "2026-01-26T00:08:20.734Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYzdCMmFkRHdJNXYwdmRJUDlNS2stUWc",
      },
    ],
  },
};
