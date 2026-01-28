export const phase3Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Determining next agent to invoke...",
        },
        datetime: "2026-01-25T23:00:09.404Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXb1o5MmFiemtINWpZdmRJUG9iQ0V5QW8",
      },
      {
        status: "processing",
        data: {
          message: "Invoking tool: DocumentAgent...",
          arguments: {
            items: [
              {
                documentType: "detailed listing",
                item: "Wages incl. N.I",
                timeframe: {
                  endDate: "2024-12-31",
                  startDate: "2024-01-01",
                },
              },
            ],
          },
        },
        datetime: "2026-01-25T23:00:15.164Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZmFCMmFjdjlLYlNja2RVUDZlS1h5QW8",
      },
      {
        status: "processing",
        data: {
          message:
            "Tool DocumentAgent completed, adding result to interaction...",
          agentResult: {
            items: [
              {
                documentType: "detailed listing",
                item: "Wages incl. N.I",
                requestDocumentContent:
                  'Based on the provided document data, the item "Wages incl. N.I" falls within the timeframe from 2024-01-01 to 2024-12-31. Key insights include [INSIGHT_PLACEHOLDER].',
              },
            ],
          },
        },
        datetime: "2026-01-25T23:00:15.164Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZmFCMmFjdjlLYlNja2RVUDZlS1h5QW8",
      },
      {
        status: "processing",
        data: {
          message: "Tools invocation completed, finalizing next steps...",
        },
        datetime: "2026-01-25T23:00:19.267Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXZ2FCMmFlTDhPUENEa2RVUHNhREQwUW8",
      },
      {
        status: "processing",
        data: {
          message: "Orchestration completed successfully, finalizing...",
        },
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXaTZCMmFmallHOXpza2RVUGs5SHNnUVk",
        datetime: "2026-01-25T23:00:28.970Z",
      },
      {
        status: "processed",
        data: {
          phase: 2,
          message:
            "I have prepared a request for the detailed transaction listing for 'Wages incl. N.I'. Please upload the breakdown of these costs to proceed with the investigation.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal: "Upload detailed listing for Wages incl. N.I",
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
                status: "awaiting_listing",
                requiredEvidence: [],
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
                  auditEvidence: [],
                  status: "pending_upload",
                  uploadConfig: [
                    "application/pdf",
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    "text/csv",
                  ],
                  requestTemplate:
                    'Based on the provided document data, the item "Wages incl. N.I" falls within the timeframe from 2024-01-01 to 2024-12-31. Please provide the detailed transaction listing.',
                },
              ],
            },
          },
        },
        datetime: "2026-01-25T23:00:28.973Z",
        interactionId:
          "v1_ChdTWjkyYWZ5dkw1V1R4TjhQemVqRXVRcxIXaTZCMmFmallHOXpza2RVUGs5SHNnUVk",
      },
    ],
  },
};
