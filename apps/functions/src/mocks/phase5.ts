export const phase5Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:46:19.341Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXOEtCMmFmYnlMTlhaN004UHliZTgyUW8",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: DocumentParser...",
          arguments: {
            fileName: "payslip.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-01-25T23:46:23.604Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVHF0MmFielpIT0RPbnNFUGdhVDctQWc",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool DocumentParser completed, adding result to interaction...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Basic Salary - Estate Manager",
                amount: 4500,
                category: "Earnings",
                year: 2024,
                notes: "Monthly salary (£54,000 p.a.) - June 2024",
              },
              {
                name: "Income Tax",
                amount: -720,
                category: "Deductions",
                year: 2024,
                notes: "PAYE deduction - Tax Code 1257L",
              },
              {
                name: "National Insurance (Employee)",
                amount: -413.16,
                category: "Deductions",
                year: 2024,
                notes:
                  "Employee NI contribution (12% on earnings above threshold)",
              },
              {
                name: "Pension Contribution (Employee)",
                amount: -225,
                category: "Deductions",
                year: 2024,
                notes: "Employee pension contribution (5% of gross salary)",
              },
              {
                name: "Employer National Insurance",
                amount: 621,
                category: "Employer Costs",
                year: 2024,
                notes: "Employer NI contribution (13.8% of gross salary)",
              },
              {
                name: "Employer Pension Contribution",
                amount: 135,
                category: "Employer Costs",
                year: 2024,
                notes: "Employer pension contribution (3% of gross salary)",
              },
            ],
            totalAmount: 3141.84,
            currency: "GBP",
            documentType: "Payslip",
            address: {
              line1: "Property Management Company Limited",
              line2: "123 Property Management House, London",
              postcode: "E14 5AB",
              country: "United Kingdom",
              countryIso: "GB",
            },
            metadata: {
              itemCount: 6,
              categories: ["Earnings", "Deductions", "Employer Costs"],
              processingTime: 450,
            },
          },
        },
        datetime: "2026-01-25T23:46:26.605Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVHF0MmFielpIT0RPbnNFUGdhVDctQWc",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:46:32.525Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVjZ0MmFiekNFdEhaN004UHRlcm0yUW8",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVzZ0MmFjbTFLOXpza2RVUGs5SHNnUVk",
        datetime: "2026-01-25T23:46:37.210Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 2,
          message:
            "The pay slip for the Estate Manager has been successfully parsed. I am now proceeding to validate this evidence against the reported staffing costs.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal: "Execute testing via TestingAgent",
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
            flaggedItems: [
              {
                name: "Wages incl. N.I",
                status: "evidence_received",
                requiredEvidence: ["Estate Manager pay slip for June 2024"],
                testResult: null,
              },
            ],
          },
          uiComponent: {
            type: "none",
            data: {},
          },
        },
        datetime: "2026-01-25T23:46:37.213Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVzZ0MmFjbTFLOXpza2RVUGs5SHNnUVk",
      },
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:46:37.213Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXVzZ0MmFjbTFLOXpza2RVUGs5SHNnUVk",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: TestingAgent...",
          arguments: {
            auditEvidenceDocument: {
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
            detailedListingItem: {
              amount: 61452,
              category: "Management & Administration",
              name: "Estate Manager",
              notes: "Base salary: £54,000 | Employer NI (13.8%): £7,452",
              year: 2024,
            },
            flaggedItem: {
              amount: 1310.18,
              category: "Management",
              name: "Wages incl. N.I",
              year: 2024,
            },
          },
        },
        datetime: "2026-01-25T23:46:43.149Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWWF0MmFiUDBKSWpubnNFUHktSzhrUUk",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool TestingAgent completed, adding result to interaction...",
          agentResult: {
            testResults: [
              {
                name: "Estate Manager pay slip for June 2024",
                testPerformed: "Verified existence and accuracy of pay slip.",
                pass: true,
                notes:
                  "Pay slip matches detailed listing item and shows correct salary and NI contributions.",
              },
            ],
          },
        },
        datetime: "2026-01-25T23:46:43.150Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWWF0MmFiUDBKSWpubnNFUHktSzhrUUk",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:46:47.657Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIWWnF0MmFkLVVFN1dMa2RVUHV0T2lLUQ",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYzZ0MmFkVGVCUE9Ea2RVUDBacmJtQXc",
        datetime: "2026-01-25T23:47:00.168Z",
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "Testing for 'Wages incl. N.I' is complete. The Estate Manager's pay slip for June 2024 has been verified against the detailed listing and the service charge statement. The test passed successfully.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Review testing results and proceed to final report",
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
            type: "testing_results_review",
            data: {
              results: [
                {
                  itemName: "Wages incl. N.I",
                  auditEvidence: ["Estate Manager pay slip for June 2024"],
                  testResult: "Pass",
                  findings:
                    "Pay slip matches detailed listing item and shows correct salary and NI contributions.",
                },
              ],
            },
          },
        },
        datetime: "2026-01-25T23:47:00.168Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXYzZ0MmFkVGVCUE9Ea2RVUDBacmJtQXc",
      },
    ],
  },
};
