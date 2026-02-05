export const phase4Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message: "Analysing the previous steps to determine the next step...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXSGFTQ2FjbkVBZk9Ra2RVUDA1ZlprUWM",
      },
      {
        status: "processing",
        data: {
          message: "Calling upon DocumentParser to handle this task...",
          arguments: {
            fileName: "wages-details.pdf",
            fileSize: 524288,
            fileType: "application/pdf",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXTEtTQ2FkT09FOXV1bnNFUGtOVGdrQVE",
      },
      {
        status: "processing",
        data: {
          message: "DocumentParser has completed. Analysing the results...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Estate Manager (EMP-001)",
                amount: 61452,
                category: "Management",
                year: 2024,
                notes: "Full-time on-site manager, 100% dedicated",
              },
              {
                name: "Assistant Manager (EMP-002)",
                amount: 50072,
                category: "Management",
                year: 2024,
                notes: "Full-time on-site assistant, 100% dedicated",
              },
              {
                name: "Property Administrator (EMP-003)",
                amount: 40968,
                category: "Management",
                year: 2024,
                notes: "Full-time on-site administrator, 100% dedicated",
              },
              {
                name: "Finance Administrator (EMP-004)",
                amount: 34140,
                category: "Management",
                year: 2024,
                notes: "Full-time on-site finance admin, 100% dedicated",
              },
              {
                name: "Head Concierge (EMP-005)",
                amount: 43244,
                category: "Other",
                year: 2024,
                notes: "Full-time on-site head concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Day Shift A (EMP-006)",
                amount: 38692,
                category: "Other",
                year: 2024,
                notes: "Full-time day shift concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Day Shift B (EMP-007)",
                amount: 38692,
                category: "Other",
                year: 2024,
                notes: "Full-time day shift concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Day Shift C (EMP-008)",
                amount: 38692,
                category: "Other",
                year: 2024,
                notes: "Full-time day shift concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Night Shift A (EMP-009)",
                amount: 37554,
                category: "Other",
                year: 2024,
                notes: "Full-time night shift concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Night Shift B (EMP-010)",
                amount: 37554,
                category: "Other",
                year: 2024,
                notes: "Full-time night shift concierge, 100% dedicated",
              },
              {
                name: "Concierge Officer - Night Shift C (EMP-011)",
                amount: 37554,
                category: "Other",
                year: 2024,
                notes: "Full-time night shift concierge, 100% dedicated",
              },
              {
                name: "Relief Concierge A (EMP-012)",
                amount: 36416,
                category: "Other",
                year: 2024,
                notes: "Relief concierge covering leave and sickness",
              },
              {
                name: "Relief Concierge B (EMP-013)",
                amount: 36416,
                category: "Other",
                year: 2024,
                notes: "Relief concierge covering leave and sickness",
              },
              {
                name: "Relief Concierge C (EMP-014)",
                amount: 36416,
                category: "Other",
                year: 2024,
                notes: "Relief concierge covering leave and sickness",
              },
              {
                name: "Building Supervisor (EMP-015)",
                amount: 52348,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time on-site building supervisor",
              },
              {
                name: "Maintenance Technician A (EMP-016)",
                amount: 45520,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time maintenance technician",
              },
              {
                name: "Maintenance Technician B (EMP-017)",
                amount: 45520,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time maintenance technician",
              },
              {
                name: "Maintenance Technician C (EMP-018)",
                amount: 45520,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time maintenance technician",
              },
              {
                name: "Handyperson A (EMP-019)",
                amount: 37554,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time handyperson",
              },
              {
                name: "Handyperson B (EMP-020)",
                amount: 37554,
                category: "Maintenance",
                year: 2024,
                notes: "Full-time handyperson",
              },
              {
                name: "Cleaning Supervisor (EMP-021)",
                amount: 34140,
                category: "Cleaning",
                year: 2024,
                notes: "Full-time cleaning supervisor",
              },
              {
                name: "Cleaner A (EMP-022)",
                amount: 31864,
                category: "Cleaning",
                year: 2024,
                notes: "Full-time cleaner",
              },
              {
                name: "Cleaner B (EMP-023)",
                amount: 31864,
                category: "Cleaning",
                year: 2024,
                notes: "Full-time cleaner",
              },
              {
                name: "Senior Property Manager (allocated) (EMP-024)",
                amount: 27312,
                category: "Management",
                year: 2024,
                notes: "Allocated 30.00% based on unit count",
              },
              {
                name: "Finance Manager (allocated) (EMP-025)",
                amount: 21622,
                category: "Management",
                year: 2024,
                notes: "Allocated 29.23% based on time analysis",
              },
              {
                name: "HR Manager (allocated) (EMP-026)",
                amount: 17070,
                category: "Management",
                year: 2024,
                notes: "Allocated 25.00% across 4 properties",
              },
              {
                name: "Compliance Officer (allocated) (EMP-027)",
                amount: 19346,
                category: "Management",
                year: 2024,
                notes: "Allocated 30.90% based on workload",
              },
              {
                name: "IT Support (allocated) (EMP-028)",
                amount: 14794,
                category: "Management",
                year: 2024,
                notes: "Allocated 27.08% based on ticket volume",
              },
              {
                name: "Legal Support (allocated) (EMP-029)",
                amount: 12518,
                category: "Management",
                year: 2024,
                notes: "Allocated 15.72% based on case hours",
              },
              {
                name: "Contingency / Agency Staff Cover (AGENCY-001)",
                amount: 5736,
                category: "Other",
                year: 2024,
                notes: "Emergency cover for sick leave and holidays",
              },
            ],
            totalAmount: 1048146,
            currency: "GBP",
            documentType: "Comprehensive Payroll and Site Allocation Schedule",
            metadata: {
              itemCount: 30,
              categories: ["Management", "Other", "Maintenance", "Cleaning"],
              periodStart: "2024-01-01",
              periodEnd: "2024-12-31",
              documentComponents: [
                "Staffing Summary",
                "Detailed Payroll Allocation Table",
                "Head Office Cost Allocation",
              ],
              evidenceTypes: ["payroll_records", "site_allocation_schedule"],
              note: "Document details on-site staff costs and allocated head office support for an 800-unit estate for the 2024 period.",
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXTEtTQ2FkT09FOXV1bnNFUGtOVGdrQVE",
      },
      {
        status: "processing",
        data: { message: "All tasks completed. Compiling the path forward..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXVjZTQ2FjcWlQUE9Ra2RVUHhaZlprUWM",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXWUtTQ2FidVpKX1h0bnNFUGd2S2ttUVE",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "Detailed payroll listing received. Automatically continuing to define audit standards and evidence requirements for 'Wages incl. N.I'.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Define audit standards and select samples for payroll verification.",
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
              { id: "final_review", label: "Final Review", status: "pending" },
              { id: "completion", label: "Completion", status: "pending" },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "listing_received",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXWUtTQ2FidVpKX1h0bnNFUGd2S2ttUVE",
      },
      {
        status: "processing",
        data: { message: "Evaluating current state to plan the next move..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXWUtTQ2FidVpKX1h0bnNFUGd2S2ttUVE",
      },
      {
        status: "processing",
        data: {
          message: "Handing over to StandardsAgent to proceed...",
          arguments: {
            currency: "GBP",
            flaggedItem: {
              amount: 1310.18,
              category: "Management",
              description:
                "Personnel costs including National Insurance. (Single leaseholder share)",
              flagReason:
                "Exceeds materiality threshold and represents a sensitive cost category per RICS best practices.",
              name: "Wages incl. N.I",
            },
            materiality: 1269.8322,
            materialityThresholdPercentage: 0.21,
            totalAmount: 6046.82,
            uploadedListing: {
              currency: "GBP",
              documentType:
                "Comprehensive Payroll and Site Allocation Schedule",
              lineItems: [
                {
                  amount: 61452,
                  category: "Management",
                  name: "Estate Manager (EMP-001)",
                  notes: "Full-time on-site manager, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 50072,
                  category: "Management",
                  name: "Assistant Manager (EMP-002)",
                  notes: "Full-time on-site assistant, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 40968,
                  category: "Management",
                  name: "Property Administrator (EMP-003)",
                  notes: "Full-time on-site administrator, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 34140,
                  category: "Management",
                  name: "Finance Administrator (EMP-004)",
                  notes: "Full-time on-site finance admin, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 43244,
                  category: "Other",
                  name: "Head Concierge (EMP-005)",
                  notes: "Full-time on-site head concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 38692,
                  category: "Other",
                  name: "Concierge Officer - Day Shift A (EMP-006)",
                  notes: "Full-time day shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 38692,
                  category: "Other",
                  name: "Concierge Officer - Day Shift B (EMP-007)",
                  notes: "Full-time day shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 38692,
                  category: "Other",
                  name: "Concierge Officer - Day Shift C (EMP-008)",
                  notes: "Full-time day shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 37554,
                  category: "Other",
                  name: "Concierge Officer - Night Shift A (EMP-009)",
                  notes: "Full-time night shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 37554,
                  category: "Other",
                  name: "Concierge Officer - Night Shift B (EMP-010)",
                  notes: "Full-time night shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 37554,
                  category: "Other",
                  name: "Concierge Officer - Night Shift C (EMP-011)",
                  notes: "Full-time night shift concierge, 100% dedicated",
                  year: 2024,
                },
                {
                  amount: 36416,
                  category: "Other",
                  name: "Relief Concierge A (EMP-012)",
                  notes: "Relief concierge covering leave and sickness",
                  year: 2024,
                },
                {
                  amount: 36416,
                  category: "Other",
                  name: "Relief Concierge B (EMP-013)",
                  notes: "Relief concierge covering leave and sickness",
                  year: 2024,
                },
                {
                  amount: 36416,
                  category: "Other",
                  name: "Relief Concierge C (EMP-014)",
                  notes: "Relief concierge covering leave and sickness",
                  year: 2024,
                },
                {
                  amount: 52348,
                  category: "Maintenance",
                  name: "Building Supervisor (EMP-015)",
                  notes: "Full-time on-site building supervisor",
                  year: 2024,
                },
                {
                  amount: 45520,
                  category: "Maintenance",
                  name: "Maintenance Technician A (EMP-016)",
                  notes: "Full-time maintenance technician",
                  year: 2024,
                },
                {
                  amount: 45520,
                  category: "Maintenance",
                  name: "Maintenance Technician B (EMP-017)",
                  notes: "Full-time maintenance technician",
                  year: 2024,
                },
                {
                  amount: 45520,
                  category: "Maintenance",
                  name: "Maintenance Technician C (EMP-018)",
                  notes: "Full-time maintenance technician",
                  year: 2024,
                },
                {
                  amount: 37554,
                  category: "Maintenance",
                  name: "Handyperson A (EMP-019)",
                  notes: "Full-time handyperson",
                  year: 2024,
                },
                {
                  amount: 37554,
                  category: "Maintenance",
                  name: "Handyperson B (EMP-020)",
                  notes: "Full-time handyperson",
                  year: 2024,
                },
                {
                  amount: 34140,
                  category: "Cleaning",
                  name: "Cleaning Supervisor (EMP-021)",
                  notes: "Full-time cleaning supervisor",
                  year: 2024,
                },
                {
                  amount: 31864,
                  category: "Cleaning",
                  name: "Cleaner A (EMP-022)",
                  notes: "Full-time cleaner",
                  year: 2024,
                },
                {
                  amount: 31864,
                  category: "Cleaning",
                  name: "Cleaner B (EMP-023)",
                  notes: "Full-time cleaner",
                  year: 2024,
                },
                {
                  amount: 27312,
                  category: "Management",
                  name: "Senior Property Manager (allocated) (EMP-024)",
                  notes: "Allocated 30.00% based on unit count",
                  year: 2024,
                },
                {
                  amount: 21622,
                  category: "Management",
                  name: "Finance Manager (allocated) (EMP-025)",
                  notes: "Allocated 29.23% based on time analysis",
                  year: 2024,
                },
                {
                  amount: 17070,
                  category: "Management",
                  name: "HR Manager (allocated) (EMP-026)",
                  notes: "Allocated 25.00% across 4 properties",
                  year: 2024,
                },
                {
                  amount: 19346,
                  category: "Management",
                  name: "Compliance Officer (allocated) (EMP-027)",
                  notes: "Allocated 30.90% based on workload",
                  year: 2024,
                },
                {
                  amount: 14794,
                  category: "Management",
                  name: "IT Support (allocated) (EMP-028)",
                  notes: "Allocated 27.08% based on ticket volume",
                  year: 2024,
                },
                {
                  amount: 12518,
                  category: "Management",
                  name: "Legal Support (allocated) (EMP-029)",
                  notes: "Allocated 15.72% based on case hours",
                  year: 2024,
                },
                {
                  amount: 5736,
                  category: "Other",
                  name: "Contingency / Agency Staff Cover (AGENCY-001)",
                  notes: "Emergency cover for sick leave and holidays",
                  year: 2024,
                },
              ],
              metadata: {
                categories: ["Management", "Other", "Maintenance", "Cleaning"],
                documentComponents: [
                  "Staffing Summary",
                  "Detailed Payroll Allocation Table",
                  "Head Office Cost Allocation",
                ],
                evidenceTypes: ["payroll_records", "site_allocation_schedule"],
                itemCount: 30,
                note: "Document details on-site staff costs and allocated head office support for an 800-unit estate for the 2024 period.",
                periodEnd: "2024-12-31",
                periodStart: "2024-01-01",
              },
              success: true,
              totalAmount: 1048146,
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXYTZTQ2FaN1lMc1g0N004UDRKMi00QVk",
      },
      {
        status: "processing",
        data: {
          message: "StandardsAgent has completed. Analysing the results...",
          agentResult: {
            demoModeActive: true,
            productionScalingNote:
              "In production, per ISA 530, a population of 30 items would require a minimum sample of 10 items or 30% of the total value (£314,443.80), whichever is higher. All items exceeding the performance materiality threshold of £1,269.83 would be stratified for 100% testing. This demo selects the most material item to illustrate the evidence determination process.",
            listingAnalysis: {
              totalItems: 30,
              totalValue: 1048146,
              highestValueItem: "Estate Manager (EMP-001)",
              identifiedRisks: [
                "Significant reliance on subjective allocation bases (Time Analysis, Workload, Ticket Volume) for head office staff (EMP-024 to EMP-029)",
                "High concentration of value in on-site management staff exceeding materiality by over 4,800%",
                "Potential for overlapping costs between permanent Relief Concierges (EMP-012-014) and Agency Staff (AGENCY-001)",
              ],
            },
            selectedSample: {
              itemName: "Estate Manager (EMP-001)",
              description: "Full-time on-site manager, 100% dedicated",
              amount: 61452,
              percentageOfTotal: 5.86,
              selectionRationale:
                "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend. This item carries the highest materiality risk and serves as a benchmark for on-site staff cost verification.",
              requiredEvidence: [
                {
                  evidenceName: "Employment Contract",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "Signed contract confirming job title, start date, and agreed gross salary and benefits package.",
                  reliabilityLevel: "high",
                  obtainFrom: "Managing Agent HR/Payroll Dept",
                  purpose:
                    "Verify existence of the employee and rights/obligations regarding salary amount.",
                },
                {
                  evidenceName: "Full-Year Payroll Summary (P11)",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "Cumulative payroll record for the 2024 period showing gross pay, Employer NI, and Employer Pension contributions for EMP-001.",
                  reliabilityLevel: "high",
                  obtainFrom: "Managing Agent Payroll Dept",
                  purpose:
                    "Verify the accuracy of the total amount charged to the service charge fund.",
                },
                {
                  evidenceName: "Employer NI and Pension Recalculation",
                  evidenceType: "RECALCULATION",
                  specificRequirement:
                    "Independent calculation of Employer NI at 13.8% above the secondary threshold and pension contributions against the gross salary.",
                  reliabilityLevel: "high",
                  obtainFrom: "Auditor Independent Workpaper",
                  purpose:
                    "Verify mathematical accuracy and compliance with UK statutory rates.",
                },
                {
                  evidenceName: "Bank Payment Proof (3 months)",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "Redacted bank statements or BACS file showing the net salary payment to EMP-001 for March, June, and December 2024.",
                  reliabilityLevel: "medium",
                  obtainFrom: "Managing Agent Finance Dept",
                  purpose:
                    "Verify occurrence of payment and that funds left the service charge bank account.",
                },
              ],
            },
            complianceChecks: [
              {
                requirement:
                  "RICS Service Charge Residential Management Code (Staffing)",
                testProcedure:
                  "Verify that the Estate Manager's costs do not include corporate overheads and that 100% dedication to the site is documented.",
                consequence:
                  "Breach of RICS Code if leaseholders are subsidizing the managing agent's corporate staff.",
              },
              {
                requirement: "Statutory NI Thresholds 2024/25",
                testProcedure:
                  "Recalculate Employer NI contributions using the current £9,100 per annum secondary threshold.",
                consequence:
                  "Overcharge to service charge account if NI is miscalculated or applied to exempt items.",
              },
            ],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXYTZTQ2FaN1lMc1g0N004UDRKMi00QVk",
      },
      {
        status: "processing",
        data: {
          message:
            "All agents have finished their tasks. Summarising next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXZ0tTQ2FacTNJTzdPbnNFUDA1ZnI2QU0",
      },
      {
        status: "processing",
        data: { message: "Wrapping up operations. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXaUtTQ2FiN0lMWUh5bnNFUGtyZjUwQVk",
        datetime: new Date().toISOString(),
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "Audit standards and compliance checks have been defined. Sample 'Estate Manager (EMP-001)' has been selected for verification. I will now generate the formal evidence request for the supporting documentation.",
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
              { id: "final_review", label: "Final Review", status: "pending" },
              { id: "completion", label: "Completion", status: "pending" },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "awaiting_evidence",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXaUtTQ2FiN0lMWUh5bnNFUGtyZjUwQVk",
      },
      {
        status: "processing",
        data: { message: "Evaluating current state to plan the next move..." },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXaUtTQ2FiN0lMWUh5bnNFUGtyZjUwQVk",
      },
      {
        status: "processing",
        data: {
          message: "Handing over to DocumentAgent to proceed...",
          arguments: {
            auditEvidenceDetailsMetadata: {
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
            detailedListingMetadata: {
              productionScalingNote:
                "In a production environment, this request would be decomposed into three distinct listings: 1) Anonymized Payroll Transaction Ledger (for Accuracy), 2) Staffing Allocation Matrix (for Allocation/RICS compliance), and 3) A Statutory Contribution Reconciliation (for NI/Pension verification).",
              requiredListings: [],
            },
            items: [
              {
                documentType: "audit evidence",
                item: "Estate Manager (EMP-001) Evidence Pack",
                timeframe: { endDate: "2024-12-31", startDate: "2024-01-01" },
              },
            ],
            requestType: "audit_evidence",
            serviceChargeDetails: {
              materialityThreshold: 1269.8322,
              period: "2024-01-01 to 2024-12-31",
              totalCharges: 6046.82,
            },
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tTQ2Fjak5BNEtlbnNFUDVZX0dtUWM",
      },
      {
        status: "processing",
        data: {
          message: "Task by DocumentAgent complete. Processing results...",
          agentResult: {
            fileName: "Section_22_Inspection_Request_Estate_Manager.pdf",
            fileContent:
              "[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n[PROPERTY_ADDRESS]\n\n[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Sent via Email and Recorded Delivery**\n\nDear Sir/Madam,\n\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager (EMP-001)**\n\nI am writing to formally exercise my statutory right under Section 22(1) of the Landlord and Tenant Act 1985 to inspect documents relating to the service charges for the period 1 January 2024 to 31 December 2024.\n\nFollowing my review of the detailed payroll listing provided previously, I have selected a specific item for substantive testing to verify its accuracy and reasonableness. This request is necessary to ensure that the service charge fund is being managed in accordance with the terms of the lease and the RICS Service Charge Residential Management Code.\n\n**Sampled Item: Estate Manager (EMP-001)**  \n**Amount: £61,452.00**\n\nTo verify the validity of this charge, I require the following supporting documentation:\n\na) **Employment Contract**\n   - **Specific Requirement:** A signed contract (or redacted copy) confirming the job title, start date, and the agreed gross salary and benefits package for the individual identified as EMP-001.\n   - **Purpose:** To verify that the employee exists and that the salary charged to the service charge account matches the legally binding agreement.\n\nb) **Full-Year Payroll Summary (P11)**\n   - **Specific Requirement:** The cumulative payroll record for the 2024 period showing the total gross pay, Employer National Insurance (NI), and Employer Pension contributions specifically for EMP-001.\n   - **Purpose:** To confirm that the total figure of £61,452.00 correctly reflects the actual costs incurred for this specific employee.\n\nc) **Employer NI and Pension Recalculation Data**\n   - **Specific Requirement:** A breakdown of the calculations used to determine the Employer NI and Pension contributions for this staff member.\n   - **Purpose:** To verify that statutory rates (such as the 13.8% NI threshold) have been applied correctly and that the service charge is not being overcharged through mathematical error.\n\nd) **Proof of Bank Payment (Sampling)**\n   - **Specific Requirement:** Redacted bank statements or BACS confirmation files showing the net salary payments made to EMP-001 for the months of March, June, and December 2024.\n   - **Purpose:** To confirm that the payments actually left the service charge bank account and reached the intended employee.\n\nThese documents will enable me to verify that the Estate Manager's costs are site-specific, mathematically accurate, and do not include any unauthorised corporate overheads, as per the RICS Service Charge Residential Management Code.\n\n**Statutory Compliance**\n\nIn accordance with Section 22(2) of the Landlord and Tenant Act 1985, you are required to make these documents available for inspection within 21 days of receipt of this request. Electronic copies in PDF format are acceptable and may be sent to [EMAIL_PLACEHOLDER].\n\nPlease be aware that failure to comply with a Section 22 request without reasonable excuse is a summary offence under Section 25 of the Landlord and Tenant Act 1985.\n\nI look forward to receiving your confirmation of receipt within 3 working days. If you require any clarification regarding the scope of this request, please contact me immediately.\n\nYours faithfully,\n\n[LEASEHOLDER_NAME]\n[PROPERTY_ADDRESS]\n\ncc: [Freeholder/Residents' Management Company, if applicable]\n\n**Legal Reference Note:**\n*Landlord and Tenant Act 1985, Section 22: \"The landlord shall... permit the tenant to inspect the accounts, receipts and other documents... and to take copies of or extracts from them.\"*\n*RICS Service Charge Residential Management Code: Paragraph 12.2 (Staffing Costs and Allocation).*\n\n---",
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXa0tTQ2Fjak5BNEtlbnNFUDVZX0dtUWM",
      },
      {
        status: "processing",
        data: {
          message: "Agent activities concluded. Formulating next steps...",
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIWbnFTQ2FZdEYwYi1SMVEtMWpQTG9Bdw",
      },
      {
        status: "processing",
        data: { message: "Processing complete. Finalising..." },
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXczZTQ2FhZWxLdEhqbnNFUHVfYVJ3UWs",
        datetime: new Date().toISOString(),
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "I have generated the formal Section 22 Evidence Request for the 'Estate Manager (EMP-001)'. This letter specifies the requirements for the Employment Contract, P11 Payroll Summary, NI recalculations, and bank proofs. Please review the letter and upload the requested evidence pack to continue the investigation.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the requested audit evidence for 'Estate Manager (EMP-001)'",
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
              { id: "final_review", label: "Final Review", status: "pending" },
              { id: "completion", label: "Completion", status: "pending" },
            ],
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "awaiting_evidence",
              requiredListings: [
                "Comprehensive Payroll and Staff Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n[PROPERTY_ADDRESS]\n\n[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Sent via [Post/Email: EMAIL_PLACEHOLDER]**\n\n**Subject: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\n**RE: [PROPERTY_ADDRESS] - Statutory Request for Information**\n\nI am writing to you in my capacity as a leaseholder at the above property. This letter constitutes a formal request under **Section 22(1) of the Landlord and Tenant Act 1985** (as amended) to inspect accounts, receipts, and other documents associated with the service charge for the period **1 January 2024 to 31 December 2024**.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness and ensure they have been properly incurred in accordance with **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the item(s) listed below.\n\n### **Required Detailed Listings**\n\n1.  **Comprehensive Payroll and Staff Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\n    We require a detailed breakdown of all personnel costs charged to the service charge account to verify that these costs relate specifically to this property and have been calculated accurately.\n\n    **Required schedule format and data points:**\n    - Employee ID and Role\n    - Pay Period and Gross Pay\n    - Employer National Insurance and Pension contributions\n    - Total Cost per employee\n    - Site Allocation Percentage (%) and the specific Allocation Basis (e.g., hours worked on-site)\n    - Final Allocated Amount charged to this property\n\n    **Rationale:** Personnel costs represent a significant portion of the management budget. We need to verify that the staff being charged for actually performed duties at this site, that the time was allocated correctly between different properties in your portfolio, and that the financial calculations for taxes and pensions are correct. This request aligns with **RICS Service Charge Residential Management Code (3rd Edition), Section 3.2**, regarding staffing transparency and service breakdown.\n\n### **Statutory Compliance**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide these facilities for inspection within **21 days** of receipt of this notice. \n\nTo facilitate an efficient review, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to **[EMAIL_PLACEHOLDER]**. Providing these documents digitally will satisfy the requirement to afford me facilities for inspecting the documents and taking copies.\n\nPlease be aware that failure to comply with a request under Section 22 without reasonable excuse is a summary offence under **Section 25 of the Landlord and Tenant Act 1985**.\n\n### **Next Steps**\n\nPlease confirm receipt of this letter within 3 working days. If you require any clarification regarding the specific data points requested, please contact me within this same period to ensure the 21-day statutory deadline is met.\n\nI look forward to receiving the requested schedules shortly.\n\nYours faithfully,\n\n\n\n[LEASEHOLDER_NAME]",
            detailedListings: [
              {
                status: "uploaded",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, including transaction-level payroll data, employer tax contributions, and site-specific allocation percentages.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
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
                startDate: "2024-01-01",
                endDate: "2024-12-31",
                exampleFormat:
                  "| Employee ID | Role | Pay Period | Gross Pay | Employer NI | Pension | Total Cost | Site Allocation % | Allocated Amount | Allocation Basis (e.g. Hours) |",
              },
            ],
            auditEvidence: [
              {
                name: "Employment Contract",
                specificRequirement:
                  "Signed contract confirming job title, start date, and agreed gross salary and benefits package.",
                status: "pending_upload",
                reason:
                  "Verify existence of the employee and rights/obligations regarding salary amount.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Full-Year Payroll Summary (P11)",
                specificRequirement:
                  "Cumulative payroll record for the 2024 period showing gross pay, Employer NI, and Employer Pension contributions for EMP-001.",
                status: "pending_upload",
                reason:
                  "Verify the accuracy of the total amount charged to the service charge fund.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Employer NI and Pension Recalculation",
                specificRequirement:
                  "Independent calculation of Employer NI at 13.8% above the secondary threshold and pension contributions against the gross salary.",
                status: "pending_upload",
                reason:
                  "Verify mathematical accuracy and compliance with UK statutory rates.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
              {
                name: "Bank Payment Proof (3 months)",
                specificRequirement:
                  "Redacted bank statements or BACS file showing the net salary payment to EMP-001 for March, June, and December 2024.",
                status: "pending_upload",
                reason:
                  "Verify occurrence of payment and that funds left the service charge bank account.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Staff Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleDescription: "Full-time on-site manager, 100% dedicated",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Selected as the primary key item because it is the highest absolute value in the listing (£61,452), representing 5.86% of the total payroll spend.",
              },
            ],
            auditEvidenceRequestDocuments: [
              {
                evidence: [
                  "Employment Contract",
                  "Full-Year Payroll Summary (P11)",
                  "Employer NI and Pension Recalculation",
                  "Bank Payment Proof (3 months)",
                ],
                content:
                  "[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n[PROPERTY_ADDRESS]\n\n[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Sent via Email and Recorded Delivery**\n\nDear Sir/Madam,\n\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager (EMP-001)**\n\nI am writing to formally exercise my statutory right under Section 22(1) of the Landlord and Tenant Act 1985 to inspect documents relating to the service charges for the period 1 January 2024 to 31 December 2024.\n\nFollowing my review of the detailed payroll listing provided previously, I have selected a specific item for substantive testing to verify its accuracy and reasonableness. This request is necessary to ensure that the service charge fund is being managed in accordance with the terms of the lease and the RICS Service Charge Residential Management Code.\n\n**Sampled Item: Estate Manager (EMP-001)**  \n**Amount: £61,452.00**\n\nTo verify the validity of this charge, I require the following supporting documentation:\n\na) **Employment Contract**\n   - **Specific Requirement:** A signed contract (or redacted copy) confirming the job title, start date, and the agreed gross salary and benefits package for the individual identified as EMP-001.\n   - **Purpose:** To verify that the employee exists and that the salary charged to the service charge account matches the legally binding agreement.\n\nb) **Full-Year Payroll Summary (P11)**\n   - **Specific Requirement:** The cumulative payroll record for the 2024 period showing the total gross pay, Employer National Insurance (NI), and Employer Pension contributions specifically for EMP-001.\n   - **Purpose:** To confirm that the total figure of £61,452.00 correctly reflects the actual costs incurred for this specific employee.\n\nc) **Employer NI and Pension Recalculation Data**\n   - **Specific Requirement:** A breakdown of the calculations used to determine the Employer NI and Pension contributions for this staff member.\n   - **Purpose:** To verify that statutory rates (such as the 13.8% NI threshold) have been applied correctly and that the service charge is not being overcharged through mathematical error.\n\nd) **Proof of Bank Payment (Sampling)**\n   - **Specific Requirement:** Redacted bank statements or BACS confirmation files showing the net salary payments made to EMP-001 for the months of March, June, and December 2024.\n   - **Purpose:** To confirm that the payments actually left the service charge bank account and reached the intended employee.\n\nThese documents will enable me to verify that the Estate Manager's costs are site-specific, mathematically accurate, and do not include any unauthorised corporate overheads, as per the RICS Service Charge Residential Management Code.\n\n**Statutory Compliance**\n\nIn accordance with Section 22(2) of the Landlord and Tenant Act 1985, you are required to make these documents available for inspection within 21 days of receipt of this request. Electronic copies in PDF format are acceptable and may be sent to [EMAIL_PLACEHOLDER].\n\nPlease be aware that failure to comply with a Section 22 request without reasonable excuse is a summary offence under Section 25 of the Landlord and Tenant Act 1985.\n\nI look forward to receiving your confirmation of receipt within 3 working days. If you require any clarification regarding the scope of this request, please contact me immediately.\n\nYours faithfully,\n\n[LEASEHOLDER_NAME]\n[PROPERTY_ADDRESS]\n\ncc: [Freeholder/Residents' Management Company, if applicable]\n\n**Legal Reference Note:**\n*Landlord and Tenant Act 1985, Section 22: \"The landlord shall... permit the tenant to inspect the accounts, receipts and other documents... and to take copies of or extracts from them.\"\n*RICS Service Charge Residential Management Code: Paragraph 12.2 (Staffing Costs and Allocation).*",
              },
            ],
            testingResults: [],
          },
        },
        datetime: new Date().toISOString(),
        interactionId:
          "v1_ChcycUtDYVlheklPR1cyOG9QeFBDNWdBMBIXczZTQ2FhZWxLdEhqbnNFUHVfYVJ3UWs",
      },
    ],
  },
};
