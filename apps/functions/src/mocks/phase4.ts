export const phase4Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:12:31.291Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXaTZCMmFmallHOXpza2RVUGs5SHNnUVk",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: DocumentParser...",
          arguments: {
            fileName: "wages-details.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-01-25T23:12:35.315Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWXFOMmFmaVFBdWI1a2RVUGtJZW1pQVk",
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
                name: "Estate Manager",
                amount: 61452,
                category: "Management & Administration",
                year: 2024,
                notes: "Base salary: £54,000 | Employer NI (13.8%): £7,452",
              },
              {
                name: "Assistant Manager",
                amount: 50072,
                category: "Management & Administration",
                year: 2024,
                notes: "Base salary: £44,000 | Employer NI (13.8%): £6,072",
              },
              {
                name: "Property Administrator",
                amount: 40968,
                category: "Management & Administration",
                year: 2024,
                notes: "Base salary: £36,000 | Employer NI (13.8%): £4,968",
              },
              {
                name: "Finance Administrator",
                amount: 34140,
                category: "Management & Administration",
                year: 2024,
                notes: "Base salary: £30,000 | Employer NI (13.8%): £4,140",
              },
              {
                name: "Head Concierge",
                amount: 43244,
                category: "Concierge Services",
                year: 2024,
                notes: "Base salary: £38,000 | Employer NI (13.8%): £5,244",
              },
              {
                name: "Concierge Officers (Day shift) × 3",
                amount: 116076,
                category: "Concierge Services",
                year: 2024,
                notes: "Base salary: £102,000 | Employer NI (13.8%): £14,076",
              },
              {
                name: "Concierge Officers (Night shift) × 3",
                amount: 112662,
                category: "Concierge Services",
                year: 2024,
                notes: "Base salary: £99,000 | Employer NI (13.8%): £13,662",
              },
              {
                name: "Relief Concierge × 3",
                amount: 109248,
                category: "Concierge Services",
                year: 2024,
                notes: "Base salary: £96,000 | Employer NI (13.8%): £13,248",
              },
              {
                name: "Building Supervisor",
                amount: 52348,
                category: "Maintenance Team",
                year: 2024,
                notes: "Base salary: £46,000 | Employer NI (13.8%): £6,348",
              },
              {
                name: "Maintenance Technicians × 3",
                amount: 136560,
                category: "Maintenance Team",
                year: 2024,
                notes: "Base salary: £120,000 | Employer NI (13.8%): £16,560",
              },
              {
                name: "Handypersons × 2",
                amount: 75108,
                category: "Maintenance Team",
                year: 2024,
                notes: "Base salary: £66,000 | Employer NI (13.8%): £9,108",
              },
              {
                name: "Cleaning Supervisor",
                amount: 34140,
                category: "Cleaning & Grounds",
                year: 2024,
                notes: "Base salary: £30,000 | Employer NI (13.8%): £4,140",
              },
              {
                name: "Cleaners × 2",
                amount: 63728,
                category: "Cleaning & Grounds",
                year: 2024,
                notes: "Base salary: £56,000 | Employer NI (13.8%): £7,728",
              },
              {
                name: "Senior Property Manager (allocated)",
                amount: 27312,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £24,000 | Employer NI (13.8%): £3,312",
              },
              {
                name: "Finance Manager (allocated)",
                amount: 21622,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £19,000 | Employer NI (13.8%): £2,622",
              },
              {
                name: "HR Manager (allocated)",
                amount: 17070,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £15,000 | Employer NI (13.8%): £2,070",
              },
              {
                name: "Compliance Officer (allocated)",
                amount: 19346,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £17,000 | Employer NI (13.8%): £2,346",
              },
              {
                name: "IT Support (allocated)",
                amount: 14794,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £13,000 | Employer NI (13.8%): £1,794",
              },
              {
                name: "Legal Support (allocated)",
                amount: 12518,
                category: "Head Office Support",
                year: 2024,
                notes: "Base salary: £11,000 | Employer NI (13.8%): £1,518",
              },
              {
                name: "Contingency / Agency Staff Cover",
                amount: 5736,
                category: "Contingency",
                year: 2024,
                notes: "Base salary: £5,040 | Employer NI (13.8%): £696",
              },
            ],
            totalAmount: 1048144,
            currency: "GBP",
            documentType: "Staffing Costs - Wages & National Insurance",
            address: {
              line1: "800-unit residential estate",
              line2: "London Zone 2",
              postcode: "N/A",
              country: "United Kingdom",
              countryIso: "GB",
            },
            metadata: {
              itemCount: 20,
              categories: [
                "Management & Administration",
                "Concierge Services",
                "Maintenance Team",
                "Cleaning & Grounds",
                "Head Office Support",
                "Contingency",
              ],
              processingTime: 1250,
            },
          },
        },
        datetime: "2026-01-25T23:12:38.316Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXWXFOMmFmaVFBdWI1a2RVUGtJZW1pQVk",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:12:50.352Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXY2FOMmFicUlDTUdka2RVUG9NYXowQW8",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZ0tOMmFjVHNPdlhQbnNFUGxzT2c0QUU",
        datetime: "2026-01-25T23:13:06.019Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 2,
          message:
            "Detailed listing for 'Wages incl. N.I' has been successfully parsed. Proceeding to determine specific audit evidence requirements.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Determine audit evidence requirements via StandardsAgent",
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
                status: "listing_received",
                requiredEvidence: [],
                testResult: null,
              },
            ],
          },
          uiComponent: {
            type: "none",
            data: {},
          },
        },
        datetime: "2026-01-25T23:13:06.022Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZ0tOMmFjVHNPdlhQbnNFUGxzT2c0QUU",
      },
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:13:06.022Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZ0tOMmFjVHNPdlhQbnNFUGxzT2c0QUU",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: StandardsAgent...",
          arguments: {
            currency: "GBP",
            documentType: "Staffing Costs - Wages & National Insurance",
            lineItems: [
              {
                amount: 61452,
                category: "Management & Administration",
                description:
                  "Estate Manager: Base salary: £54,000 | Employer NI (13.8%): £7,452",
              },
              {
                amount: 50072,
                category: "Management & Administration",
                description:
                  "Assistant Manager: Base salary: £44,000 | Employer NI (13.8%): £6,072",
              },
              {
                amount: 40968,
                category: "Management & Administration",
                description:
                  "Property Administrator: Base salary: £36,000 | Employer NI (13.8%): £4,968",
              },
              {
                amount: 34140,
                category: "Management & Administration",
                description:
                  "Finance Administrator: Base salary: £30,000 | Employer NI (13.8%): £4,140",
              },
              {
                amount: 43244,
                category: "Concierge Services",
                description:
                  "Head Concierge: Base salary: £38,000 | Employer NI (13.8%): £5,244",
              },
              {
                amount: 116076,
                category: "Concierge Services",
                description:
                  "Concierge Officers (Day shift) × 3: Base salary: £102,000 | Employer NI (13.8%): £14,076",
              },
              {
                amount: 112662,
                category: "Concierge Services",
                description:
                  "Concierge Officers (Night shift) × 3: Base salary: £99,000 | Employer NI (13.8%): £13,662",
              },
              {
                amount: 109248,
                category: "Concierge Services",
                description:
                  "Relief Concierge × 3: Base salary: £96,000 | Employer NI (13.8%): £13,248",
              },
              {
                amount: 52348,
                category: "Maintenance Team",
                description:
                  "Building Supervisor: Base salary: £46,000 | Employer NI (13.8%): £6,348",
              },
              {
                amount: 136560,
                category: "Maintenance Team",
                description:
                  "Maintenance Technicians × 3: Base salary: £120,000 | Employer NI (13.8%): £16,560",
              },
              {
                amount: 75108,
                category: "Maintenance Team",
                description:
                  "Handypersons × 2: Base salary: £66,000 | Employer NI (13.8%): £9,108",
              },
              {
                amount: 34140,
                category: "Cleaning & Grounds",
                description:
                  "Cleaning Supervisor: Base salary: £30,000 | Employer NI (13.8%): £4,140",
              },
              {
                amount: 63728,
                category: "Cleaning & Grounds",
                description:
                  "Cleaners × 2: Base salary: £56,000 | Employer NI (13.8%): £7,728",
              },
              {
                amount: 27312,
                category: "Head Office Support",
                description:
                  "Senior Property Manager (allocated): Base salary: £24,000 | Employer NI (13.8%): £3,312",
              },
              {
                amount: 21622,
                category: "Head Office Support",
                description:
                  "Finance Manager (allocated): Base salary: £19,000 | Employer NI (13.8%): £2,622",
              },
              {
                amount: 17070,
                category: "Head Office Support",
                description:
                  "HR Manager (allocated): Base salary: £15,000 | Employer NI (13.8%): £2,070",
              },
              {
                amount: 19346,
                category: "Head Office Support",
                description:
                  "Compliance Officer (allocated): Base salary: £17,000 | Employer NI (13.8%): £2,346",
              },
              {
                amount: 14794,
                category: "Head Office Support",
                description:
                  "IT Support (allocated): Base salary: £13,000 | Employer NI (13.8%): £1,794",
              },
              {
                amount: 12518,
                category: "Head Office Support",
                description:
                  "Legal Support (allocated): Base salary: £11,000 | Employer NI (13.8%): £1,518",
              },
              {
                amount: 5736,
                category: "Contingency",
                description:
                  "Contingency / Agency Staff Cover: Base salary: £5,040 | Employer NI (13.8%): £696",
              },
            ],
            totalAmount: 1048144,
          },
        },
        datetime: "2026-01-25T23:13:15.585Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXaXFOMmFmZlZISV9PbnNFUHJxT3BnQVU",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool StandardsAgent completed, adding result to interaction...",
          agentResult: {
            sampleSize: 1,
            itemsRequireAuditEvidence: [
              {
                name: "Estate Manager pay slip for June 2024",
                requiredEvidence: "Copy of the pay slip",
                detailedListingItem: {
                  name: "Estate Manager",
                  amount: 61452,
                  category: "Management & Administration",
                  year: 2024,
                  notes: "Base salary: £54,000 | Employer NI (13.8%): £7,452",
                },
              },
            ],
          },
        },
        datetime: "2026-01-25T23:13:15.585Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXaXFOMmFmZlZISV9PbnNFUHJxT3BnQVU",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:13:19.226Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXamFOMmFmdnRMdXVLN004UHNiYXJ3QVk",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXcWFOMmFhNm5JdFhaN004UHBKdkt5UVE",
        datetime: "2026-01-25T23:13:46.819Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 2,
          message:
            "Standards have been applied to the detailed listing. Proceeding to generate formal evidence request letters.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Generate document request letter via DocumentAgent",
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
                status: "awaiting_evidence",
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
        datetime: "2026-01-25T23:13:46.820Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXcWFOMmFhNm5JdFhaN004UHBKdkt5UVE",
      },
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:13:46.820Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXcWFOMmFhNm5JdFhaN004UHBKdkt5UVE",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: DocumentAgent...",
          arguments: {
            items: [
              {
                documentType: "pay slip",
                item: "Estate Manager pay slip for June 2024",
                timeframe: {
                  endDate: "2024-06-30",
                  startDate: "2024-06-01",
                },
              },
            ],
          },
        },
        datetime: "2026-01-25T23:13:57.726Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXdEtOMmFmbVlGLXZWeE44UDdMdlNtQVE",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool DocumentAgent completed, adding result to interaction...",
          agentResult: {
            items: [
              {
                documentType: "pay slip",
                item: "Estate Manager pay slip for June 2024",
                requestDocumentContent:
                  'Based on the provided document data, the item "Estate Manager pay slip for June 2024" falls within the timeframe from 2024-06-01 to 2024-06-30. Key insights include [INSIGHT_PLACEHOLDER].',
              },
            ],
          },
        },
        datetime: "2026-01-25T23:13:57.727Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXdEtOMmFmbVlGLXZWeE44UDdMdlNtQVE",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:14:02.334Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXdUtOMmFjYkFLT0RPbnNFUGo2VDctQWc",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXektOMmFiTGNEdWJyN004UHlablltQXc",
        datetime: "2026-01-25T23:14:21.357Z",
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "I have generated the formal request for the required audit evidence. Please upload the 'Estate Manager pay slip for June 2024' to proceed with testing.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal: "Upload Estate Manager pay slip for June 2024",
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
                status: "awaiting_evidence",
                requiredEvidence: ["Estate Manager pay slip for June 2024"],
                testResult: null,
              },
            ],
          },
          uiComponent: {
            type: "document_upload_prompt",
            data: {
              requests: [
                {
                  itemName: "Wages incl. N.I",
                  detailedListing: null,
                  auditEvidence: ["Estate Manager pay slip for June 2024"],
                  status: "pending_upload",
                  uploadConfig: ["application/pdf", "image/png", "image/jpeg"],
                  requestTemplate:
                    'Based on the provided document data, the item "Estate Manager pay slip for June 2024" falls within the timeframe from 2024-06-01 to 2024-06-30. Key insights include [INSIGHT_PLACEHOLDER].',
                },
              ],
            },
          },
        },
        datetime: "2026-01-25T23:14:21.358Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXektOMmFiTGNEdWJyN004UHlablltQXc",
      },
    ],
  },
};
