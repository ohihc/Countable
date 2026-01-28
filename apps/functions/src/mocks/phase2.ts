export const phase2Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T22:56:17.502Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWTU5MmFZcnlCNHI2dmRJUGh1YTQtQU0",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: PlanningAgent...",
          arguments: {
            currency: "GBP",
            documentType: "ServiceChargeStatement",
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
                category: "Other",
                description:
                  "Office / Concierge Space Service Charge Contribution",
              },
              {
                amount: 17.2,
                category: "Other",
                description: "Training",
              },
              {
                amount: 15.92,
                category: "Other",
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
                category: "Other",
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
                category: "Other",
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
                category: "Other",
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
              {
                amount: 7.2,
                category: "Maintenance",
                description: "Safety Report",
              },
              {
                amount: 52.11,
                category: "Maintenance",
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
                category: "Maintenance",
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
              {
                amount: 132.99,
                category: "Other",
                description: "Reserves",
              },
            ],
            totalAmount: 6046.82,
          },
        },
        datetime: "2026-01-25T22:56:26.924Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXbVo5MmFkSDhLSmJreE44UDFkZTJnUWc",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool PlanningAgent completed, adding result to interaction...",
          agentResult: {
            threshold: 1269.8321999999998,
            thresholdPercentage: 0.21,
            itemsToTest: ["Wages incl. N.I"],
          },
        },
        datetime: "2026-01-25T22:56:26.924Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXbVo5MmFkSDhLSmJreE44UDFkZTJnUWc",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T22:56:30.378Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXblo5MmFkdnJCc082eE44UDNPbmM0UU0",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXb1o5MmFiemtINWpZdmRJUG9iQ0V5QW8",
        datetime: "2026-01-25T22:56:34.960Z",
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "Risk assessment complete. 'Wages incl. N.I' (GBP 1,310.18) exceeds the calculated materiality threshold of GBP 1,269.83 and requires further investigation.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal: "Approve investigation of flagged items",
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
                status: "current",
              },
              {
                id: "investigation",
                label: "Investigation & Testing",
                status: "pending",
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
            flaggedItems: [
              {
                name: "Wages incl. N.I",
                status: "awaiting_listing",
                requiredEvidence: [],
                testResult: null,
              },
            ],
          },
          uiComponent: {
            type: "threshold_violation_report",
            data: {
              threshold: 1269.8322,
              violations: [
                {
                  name: "Wages incl. N.I",
                  amount: 1310.18,
                  category: "Management",
                  severity: "high",
                },
              ],
              summary:
                "One item exceeds the materiality threshold and requires detailed testing.",
            },
          },
        },
        datetime: "2026-01-25T22:56:34.960Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXb1o5MmFiemtINWpZdmRJUG9iQ0V5QW8",
      },
    ],
  },
};
