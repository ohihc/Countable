export const phase4Mocks = {
  result: {
    success: true,
    events: [
      {
        status: "processing",
        data: {
          message:
            "Assessing the workflow to identify the next required agent...",
        },
        datetime: "2026-02-01T15:39:31.321Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXN0dwX2FiZUZJS0t2eE44UG1vUG84QVU",
      },
      {
        status: "processing",
        data: {
          message: "Initiating DocumentParser for the next phase...",
          arguments: {
            fileName: "wages-details.pdf",
            fileSize: 0,
            fileType: "application/pdf",
          },
        },
        datetime: "2026-02-01T15:39:34.956Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXdUhOX2FjNmRGcG5ieHMwUF83ejQ0QWM",
      },
      {
        status: "processing",
        data: {
          message: "Task by DocumentParser complete. Processing results...",
          agentResult: {
            success: true,
            lineItems: [
              {
                name: "Estate Manager",
                amount: 61452,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-001 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £54,000 | Employer NI (13.8%): £7,452 | Site Allocation: 100% | Full-time on-site manager, 100% dedicated to this property",
              },
              {
                name: "Assistant Manager",
                amount: 50072,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-002 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £44,000 | Employer NI (13.8%): £6,072 | Site Allocation: 100% | Full-time on-site assistant, 100% dedicated to this property",
              },
              {
                name: "Property Administrator",
                amount: 40968,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-003 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £36,000 | Employer NI (13.8%): £4,968 | Site Allocation: 100% | Full-time on-site administrator, 100% dedicated to this property",
              },
              {
                name: "Finance Administrator",
                amount: 34140,
                category: "Management & Administration",
                year: 2024,
                notes:
                  "EMP-004 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £30,000 | Employer NI (13.8%): £4,140 | Site Allocation: 100% | Full-time on-site finance admin, 100% dedicated to this property",
              },
              {
                name: "Head Concierge",
                amount: 43244,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-005 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £38,000 | Employer NI (13.8%): £5,244 | Site Allocation: 100% | Full-time on-site head concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Day Shift A",
                amount: 38692,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-006 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Day Shift B",
                amount: 38692,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-007 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Day Shift C",
                amount: 38692,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-008 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £34,000 | Employer NI (13.8%): £4,692 | Site Allocation: 100% | Full-time day shift concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Night Shift A",
                amount: 37554,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-009 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Night Shift B",
                amount: 37554,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-010 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
              },
              {
                name: "Concierge Officer - Night Shift C",
                amount: 37554,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-011 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time night shift concierge, 100% dedicated to this property",
              },
              {
                name: "Relief Concierge A",
                amount: 36416,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-012 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
              },
              {
                name: "Relief Concierge B",
                amount: 36416,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-013 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
              },
              {
                name: "Relief Concierge C",
                amount: 36416,
                category: "Concierge Services",
                year: 2024,
                notes:
                  "EMP-014 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £32,000 | Employer NI (13.8%): £4,416 | Site Allocation: 100% | Relief concierge covering leave and sickness, 100% dedicated to this property",
              },
              {
                name: "Building Supervisor",
                amount: 52348,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-015 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £46,000 | Employer NI (13.8%): £6,348 | Site Allocation: 100% | Full-time on-site building supervisor, 100% dedicated to this property",
              },
              {
                name: "Maintenance Technician A",
                amount: 45520,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-016 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
              },
              {
                name: "Maintenance Technician B",
                amount: 45520,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-017 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
              },
              {
                name: "Maintenance Technician C",
                amount: 45520,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-018 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £40,000 | Employer NI (13.8%): £5,520 | Site Allocation: 100% | Full-time maintenance technician, 100% dedicated to this property",
              },
              {
                name: "Handyperson A",
                amount: 37554,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-019 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time handyperson, 100% dedicated to this property",
              },
              {
                name: "Handyperson B",
                amount: 37554,
                category: "Maintenance Team",
                year: 2024,
                notes:
                  "EMP-020 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £33,000 | Employer NI (13.8%): £4,554 | Site Allocation: 100% | Full-time handyperson, 100% dedicated to this property",
              },
              {
                name: "Cleaning Supervisor",
                amount: 34140,
                category: "Cleaning & Grounds",
                year: 2024,
                notes:
                  "EMP-021 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £30,000 | Employer NI (13.8%): £4,140 | Site Allocation: 100% | Full-time cleaning supervisor, 100% dedicated to this property",
              },
              {
                name: "Cleaner A",
                amount: 31864,
                category: "Cleaning & Grounds",
                year: 2024,
                notes:
                  "EMP-022 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £28,000 | Employer NI (13.8%): £3,864 | Site Allocation: 100% | Full-time cleaner, 100% dedicated to this property",
              },
              {
                name: "Cleaner B",
                amount: 31864,
                category: "Cleaning & Grounds",
                year: 2024,
                notes:
                  "EMP-023 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £28,000 | Employer NI (13.8%): £3,864 | Site Allocation: 100% | Full-time cleaner, 100% dedicated to this property",
              },
              {
                name: "Senior Property Manager (allocated)",
                amount: 27312,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-024 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £91,040 (Basic Pay: £80,000 | Employer NI: £11,040) | Site Allocation: 30% | Allocation Basis: Unit count (800/2,667 units) | Manages 3 properties plus regional oversight",
              },
              {
                name: "Finance Manager (allocated)",
                amount: 21622,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-025 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £73,970 (Basic Pay: £65,000 | Employer NI: £8,970) | Site Allocation: 29.23% | Allocation Basis: Time analysis (29.23% time spent on this property) | Shared across 5 properties",
              },
              {
                name: "HR Manager (allocated)",
                amount: 17070,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-026 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £68,280 (Basic Pay: £60,000 | Employer NI: £8,280) | Site Allocation: 25% | Allocation Basis: Equal distribution across 4 properties | Supports 4 properties equally",
              },
              {
                name: "Compliance Officer (allocated)",
                amount: 19346,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-027 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £62,590 (Basic Pay: £55,000 | Employer NI: £7,590) | Site Allocation: 30.9% | Allocation Basis: Compliance workload analysis | Regional compliance oversight",
              },
              {
                name: "IT Support (allocated)",
                amount: 14794,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-028 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £54,624 (Basic Pay: £48,000 | Employer NI: £6,624) | Site Allocation: 27.08% | Allocation Basis: Ticket volume (27.08% of total tickets) | IT support across 6 properties",
              },
              {
                name: "Legal Support (allocated)",
                amount: 12518,
                category: "Head Office Support",
                year: 2024,
                notes:
                  "EMP-029 | Period: 2024-01-01 to 2024-12-31 | Total Gross: £79,660 (Basic Pay: £70,000 | Employer NI: £9,660) | Site Allocation: 15.72% | Allocation Basis: Case hours (15.72% of billable hours) | Legal support across entire portfolio",
              },
              {
                name: "Contingency / Agency Staff Cover",
                amount: 5736,
                category: "Contingency",
                year: 2024,
                notes:
                  "AGENCY-001 | Period: 2024-01-01 to 2024-12-31 | Basic Pay: £5,040 | Employer NI (13.8%): £696 | Site Allocation: 100% | Emergency cover for sick leave and holidays. Variable staffing throughout year",
              },
            ],
            totalAmount: 1048144,
            currency: "GBP",
            documentType: "Comprehensive Payroll and Site Allocation Schedule",
            address: {
              line1: "800-unit residential estate",
              line2: "London Zone 2",
              postcode: "N/A",
              country: "United Kingdom",
              countryIso: "GB",
            },
            metadata: {
              itemCount: 29,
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
        datetime: "2026-02-01T15:39:37.957Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXdUhOX2FjNmRGcG5ieHMwUF83ejQ0QWM",
      },
      {
        status: "processing",
        data: {
          message:
            "All agents have finished their tasks. Summarising next steps...",
        },
        datetime: "2026-02-01T15:39:44.281Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXd1hOX2FlUGlHOXVYdmRJUDFkVDB5QXM",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMEhOX2FkN3ROdHFYMjhvUG1veWFrUWs",
        datetime: "2026-02-01T15:39:59.585Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "Detailed payroll listing received. Analysis of individual items and allocation methodology is now underway to identify audit samples.",
          action: "auto_continue",
          requiresUserApproval: false,
          nextInteractionGoal:
            "Determine audit evidence requirements for selected samples via Standards Agent.",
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
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "listing_received",
              requiredListings: [
                "Comprehensive Payroll and Site Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: "2026-02-01T15:39:59.588Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMEhOX2FkN3ROdHFYMjhvUG1veWFrUWs",
      },
      {
        status: "processing",
        data: {
          message:
            "Assessing the workflow to identify the next required agent...",
        },
        datetime: "2026-02-01T15:39:59.589Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXMEhOX2FkN3ROdHFYMjhvUG1veWFrUWs",
      },
      {
        status: "processing",
        data: {
          message: "Initiating StandardsAgent for the next phase...",
          arguments: {
            currency: "GBP",
            flaggedItem: {
              amount: 1310.18,
              category: "Management",
              description: "Wages incl. N.I",
              flagReason:
                "Exceeds materiality threshold and requires verification of allocation methodology per RICS guidelines.",
              name: "Wages incl. N.I",
            },
            materiality: 1269.8322,
            materialityThresholdPercentage: 0.21,
            totalAmount: 6046.82,
            uploadedListing: {
              currency: "GBP",
              documentType: "ServiceChargeStatement",
              lineItems: [
                {
                  amount: 61452,
                  category: "Management",
                  name: "Estate Manager",
                  notes: "EMP-001 | 100% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 50072,
                  category: "Management",
                  name: "Assistant Manager",
                  notes: "EMP-002 | 100% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 40968,
                  category: "Management",
                  name: "Property Administrator",
                  notes: "EMP-003 | 100% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 34140,
                  category: "Management",
                  name: "Finance Administrator",
                  notes: "EMP-004 | 100% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 43244,
                  category: "Management",
                  name: "Head Concierge",
                  notes: "EMP-005 | 100% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 27312,
                  category: "Management",
                  name: "Senior Property Manager (allocated)",
                  notes: "EMP-024 | 30% Site Allocation",
                  year: 2024,
                },
                {
                  amount: 21622,
                  category: "Management",
                  name: "Finance Manager (allocated)",
                  notes: "EMP-025 | 29.23% Site Allocation",
                  year: 2024,
                },
              ],
              success: true,
              totalAmount: 1048144,
            },
          },
        },
        datetime: "2026-02-01T15:40:05.373Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIWMW5OX2FaZVlMY1NOdmRJUHVmdmJNUQ",
      },
      {
        status: "processing",
        data: {
          message: "Task by StandardsAgent complete. Processing results...",
          agentResult: {
            demoModeActive: true,
            productionScalingNote:
              "In production, per ISA 530 rules for a population of 7 items, a minimum of 5 items would be sampled to ensure statistical representativeness. This demo selects the single most material 'Key Item' to demonstrate the evidence determination framework.",
            listingAnalysis: {
              totalItems: 7,
              totalValue: 1048144,
              highestValueItem: "Estate Manager",
              identifiedRisks: [
                "Concentration risk: Individual salaries exceed the materiality threshold of £1,269.83 by over 40x",
                "Allocation risk: 30% and 29.23% allocations for off-site managers require verification of apportionment basis",
                "Statutory risk: Employer NI and Pension contributions must be verified for payroll compliance",
              ],
            },
            selectedSample: {
              itemName: "Estate Manager",
              description:
                "EMP-001 | 100% Site Allocation | Full-time on-site management personnel",
              amount: 61452,
              percentageOfTotal: 5.86,
              selectionRationale:
                "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              requiredEvidence: [
                {
                  evidenceName: "Employment Contract",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "Signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.",
                  reliabilityLevel: "high",
                  obtainFrom: "Managing Agent HR Department",
                  purpose:
                    "To verify the existence of the role and the contractual obligation for the specific amount.",
                },
                {
                  evidenceName: "3 Months Payslips (Oct-Dec)",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "Detailed payslips showing gross pay, NI deductions, and employer contributions for the final quarter of 2024.",
                  reliabilityLevel: "high",
                  obtainFrom: "Payroll Provider / Managing Agent",
                  purpose:
                    "To verify the occurrence and accuracy of payments throughout the period.",
                },
                {
                  evidenceName: "Employer NI Recalculation",
                  evidenceType: "RECALCULATION",
                  specificRequirement:
                    "Mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.",
                  reliabilityLevel: "high",
                  obtainFrom: "Audit Calculation Workpaper",
                  purpose:
                    "To verify the mathematical accuracy of statutory add-on costs.",
                },
                {
                  evidenceName: "Bank Payment Proof",
                  evidenceType: "INSPECTION",
                  specificRequirement:
                    "BACS transfer report or bank statement snippet confirming the net pay was transferred to the employee.",
                  reliabilityLevel: "high",
                  obtainFrom: "Finance Team",
                  purpose:
                    "To provide evidence that the transaction actually occurred (Cash Outflow).",
                },
              ],
            },
            complianceChecks: [
              {
                requirement:
                  "RICS Professional Statement: Service Charges in Residential Property",
                testProcedure:
                  "Confirm that the management fee does not include these payroll costs twice and that the 100% allocation is appropriate for the site's size.",
                consequence:
                  "Potential breach of RICS Code and overcharge to leaseholders if roles overlap with managing agent's core fee.",
              },
              {
                requirement: "HMRC PAYE Compliance",
                testProcedure:
                  "Verify that all payroll taxes are being remitted to HMRC and not held in the service charge account.",
                consequence:
                  "Statutory liability for the service charge fund and potential penalties for non-compliance.",
              },
            ],
          },
        },
        datetime: "2026-02-01T15:40:20.124Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIWMW5OX2FaZVlMY1NOdmRJUHVmdmJNUQ",
      },
      {
        status: "processing",
        data: {
          message:
            "All agents have finished their tasks. Summarising next steps...",
        },
        datetime: "2026-02-01T15:40:26.565Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXN0hOX2Fkak1KZkwtdmRJUGplUHY4QXc",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXOEhOX2FiV3FNTUdGeE44UGk3LTJpQTg",
        datetime: "2026-02-01T15:40:31.038Z",
      },
      {
        status: "auto_continue",
        data: {
          phase: 3,
          message:
            "The Standards Agent has defined the audit evidence requirements for the 'Estate Manager' sample. I will now generate the formal Document Request Letter to obtain the specific employment and payment evidence needed.",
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
          },
          uiComponent: "none",
          uiComponentData: {},
        },
        datetime: "2026-02-01T15:40:31.038Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXOEhOX2FiV3FNTUdGeE44UGk3LTJpQTg",
      },
      {
        status: "processing",
        data: {
          message: "Reviewing progress to decide on the subsequent action...",
        },
        datetime: "2026-02-01T15:40:31.039Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXOEhOX2FiV3FNTUdGeE44UGk3LTJpQTg",
      },
      {
        status: "processing",
        data: {
          message: "Initiating DocumentAgent for the next phase...",
          arguments: {
            auditEvidenceDetailsMetadata: {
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
            detailedListingMetadata: {
              productionScalingNote: "N/A",
              requiredListings: [],
            },
            items: [
              {
                documentType: "audit_evidence",
                item: "Estate Manager (EMP-001) Evidence Pack",
                timeframe: {
                  endDate: "2024-12-31",
                  startDate: "2024-10-01",
                },
              },
            ],
            requestType: "audit_evidence",
            serviceChargeDetails: {
              materialityThreshold: 1269.8322,
              period: "2024",
              totalCharges: 6046.82,
            },
          },
        },
        datetime: "2026-02-01T15:40:38.959Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXLUhOX2FmMllINDYweE44UGxkQ2FtUTQ",
      },
      {
        status: "processing",
        data: {
          message: "Task by DocumentAgent complete. Processing results...",
          agentResult: {
            fileName: "Section_22_Audit_Evidence_Request_Estate_Manager.pdf",
            fileContent:
              "[DATE]\n\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to request supporting documentation for a specific service charge item to complete substantive audit testing. This request follows my review of the Estate Manager detailed schedule provided for the 2024 service charge period.\n\nThis request is made pursuant to my statutory rights under **Section 22(1) of the Landlord and Tenant Act 1985**, which entitles a tenant to inspect the accounts, receipts, and other documents relevant to the service charges for their property.\n\n**Sampled Item: Estate Manager** (Amount: £61,452.00)\n\nFollowing my review of the detailed schedule, I have selected this item for substantive testing to verify its existence, accuracy, and reasonableness. This item is significantly above the materiality threshold and represents a major expenditure for the service charge fund. I require the following supporting documents:\n\na) **Employment Contract**\n   - **Specific requirement:** A copy of the signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.\n   - **Purpose:** To verify that the role exists and that there is a formal contractual obligation to pay the specific amount charged to the fund.\n\nb) **3 Months Payslips (October - December 2024)**\n   - **Specific requirement:** Detailed payslips showing gross pay, National Insurance (NI) deductions, and employer contributions for the final quarter of 2024.\n   - **Purpose:** To confirm that payments occurred regularly and that the amounts recorded match the actual payroll outputs.\n\nc) **Employer NI Recalculation**\n   - **Specific requirement:** Documentary evidence or a breakdown of the mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.\n   - **Purpose:** To ensure the mathematical accuracy of statutory add-on costs charged to leaseholders.\n\nd) **Bank Payment Proof**\n   - **Specific requirement:** A BACS transfer report or bank statement snippet confirming the net pay was transferred from the service charge account to the employee.\n   - **Purpose:** To provide evidence that the transaction actually occurred and the cash has left the service charge fund for the intended purpose.\n\nThese documents will enable verification of the existence of the staff member, the accuracy of the payroll calculations, and compliance with the **RICS Professional Statement: Service Charges in Residential Property**, specifically ensuring that these costs do not overlap with the core management fee.\n\nUnder **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide facilities for the inspection of these documents within 21 days of receipt of this notice. Electronic copies in PDF format are acceptable and may be sent to [EMAIL PLACEHOLDER].\n\nPlease note that under **Section 25** of the same Act, failure to comply with a Section 22 request without reasonable excuse is a summary offence. This request follows my previous request for detailed listings and is necessary to ensure transparency in the management of the service charge fund.\n\nIf you require any clarification regarding this request, please contact me within 3 working days. Otherwise, I look forward to receiving the documentation by [DATE + 21 DAYS]. Please confirm receipt of this letter within 3 working days.\n\nYours sincerely,\n\n[LEASEHOLDER_NAME]",
          },
        },
        datetime: "2026-02-01T15:40:44.670Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXLUhOX2FmMllINDYweE44UGxkQ2FtUTQ",
      },
      {
        status: "processing",
        data: {
          message:
            "All agents have finished their tasks. Summarising next steps...",
        },
        datetime: "2026-02-01T15:40:51.044Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXQkhSX2FlT1RHcDcweE44UGliZlYwQWM",
      },
      {
        status: "processing",
        data: {
          message: "All steps finished. Finalising output...",
        },
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRzNSX2FjMk5GTnFYMjhvUDhmQ1prUWs",
        datetime: "2026-02-01T15:41:13.898Z",
      },
      {
        status: "processed",
        data: {
          phase: 3,
          message:
            "The audit evidence request has been generated. Please upload the requested documentation (Employment Contract, Payslips, NI Recalculation, and Bank Proof) for the 'Estate Manager' sample to begin testing.",
          action: "render_ui",
          requiresUserApproval: true,
          nextInteractionGoal:
            "Upload the requested audit evidence for the 'Estate Manager' sample for testing.",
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
          },
          flaggedItems: [
            {
              name: "Wages incl. N.I",
              status: "awaiting_evidence",
              requiredListings: [
                "Comprehensive Payroll and Site Allocation Schedule",
              ],
              testResult: null,
            },
          ],
          uiComponent: "document_upload_prompt",
          uiComponentData: {
            detailedListingsRequestDocument:
              "[DATE]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\nBy Post and Email: [EMAIL_PLACEHOLDER]\n\nFrom:\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\nProperty: [PROPERTY_ADDRESS]\n\n**SUBJECT: Section 22 Inspection Request - Detailed Service Charge Listings**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to formally exercise my statutory right under **Section 22(1) of the Landlord and Tenant Act 1985** to inspect accounts, receipts, and other documents relating to the service charges for the period ending 2024.\n\nI am requesting detailed breakdowns of specific service charge items to verify their reasonableness under **Section 19 of the Landlord and Tenant Act 1985**. Following my initial review of the service charge summary, I require granular schedules for the items listed below to ensure costs have been correctly incurred and allocated to the property.\n\n1. **Comprehensive Payroll and Site Allocation Schedule** (Flagged Item: Wages incl. N.I)\n\nA detailed breakdown is required to verify that these personnel charges are reasonable and comply with the lease obligations. This request is made in accordance with **RICS Service Charge Residential Management Code (2023) Section 3.4**, which mandates transparency regarding staffing costs and their recovery.\n\n**Required schedule format:**\n- **EmployeeID**: To identify individual staff roles and ensure consistency.\n- **Period**: To confirm the costs relate to the 2023-2024 financial period.\n- **Basic Pay, Employer NI, and Pension**: To verify the components of the gross charge and statutory compliance.\n- **Site Allocation %**: To explain how the cost is shared between this property and other managed sites.\n- **Amount Charged to SC**: To confirm the final figure matches the accounts.\n\n**Rationale:** \nPersonnel costs are a significant expenditure. This schedule is necessary to verify the mathematical accuracy of National Insurance and pension calculations, and to confirm that the percentage of staff time allocated to this property is fair and reflects actual service delivery.\n\n--- \n\n**Compliance with Statutory Deadlines**\n\nIn accordance with **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to comply with this request within 21 days. To facilitate this process, I am happy to accept electronic copies of these schedules in PDF or Excel format sent to [EMAIL_PLACEHOLDER].\n\nPlease be advised that under **Section 25 of the Landlord and Tenant Act 1985**, failure to comply with a Section 22 request without reasonable excuse is a summary offence.\n\nIf you require any clarification regarding the specific data points requested, please contact me within 3 working days. Otherwise, I look forward to receiving the requested documentation by [DATE + 21 DAYS].\n\nPlease confirm receipt of this letter within 3 working days.\n\nYours faithfully,\n\n\n[LEASEHOLDER_NAME]\nLeaseholder, [PROPERTY_ADDRESS]",
            detailedListings: [
              {
                status: "uploaded",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                description:
                  "A consolidated schedule of all personnel costs charged to the service charge account, detailing individual employee components, statutory contributions (NI and Pension), and the specific methodology and percentage used to allocate these costs to the property.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                isa315Assertion: [
                  "Occurrence",
                  "Accuracy",
                  "Classification",
                  "Cut-off",
                ],
                isa500EvidenceLevel: "internal_documentary",
                ricsCodeReference:
                  "RICS 3.4 - Staffing costs and recovery transparency",
                professionalJudgment:
                  "Personnel costs are high-risk due to complex statutory calculations and the subjectivity of site-specific allocations. A single comprehensive schedule allows the auditor to simultaneously verify the mathematical accuracy of the NI/Wage calculation and the validity of the cost-sharing ratio applied to the service charge fund.",
                startDate: "2023-01-01",
                endDate: "2023-12-31",
                exampleFormat:
                  "EmployeeID | Period | Basic Pay | Employer NI | Pension | Total Gross | Site Allocation % | Amount Charged to SC",
              },
            ],
            auditEvidence: [
              {
                name: "Employment Contract",
                specificRequirement:
                  "Signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.",
                status: "pending_upload",
                reason:
                  "Verify the existence of the role and the contractual obligation for the specific amount.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "3 Months Payslips (Oct-Dec)",
                specificRequirement:
                  "Detailed payslips showing gross pay, NI deductions, and employer contributions for the final quarter of 2024.",
                status: "pending_upload",
                reason:
                  "Verify the occurrence and accuracy of payments throughout the period.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "Employer NI Recalculation",
                specificRequirement:
                  "Mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.",
                status: "pending_upload",
                reason:
                  "Verify the mathematical accuracy of statutory add-on costs.",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
              {
                name: "Bank Payment Proof",
                specificRequirement:
                  "BACS transfer report or bank statement snippet confirming the net pay was transferred to the employee.",
                status: "pending_upload",
                reason:
                  "Provide evidence that the transaction actually occurred (Cash Outflow).",
                flaggedItemName: "Wages incl. N.I",
                flaggedItemCategory: "Management",
                listingName:
                  "Comprehensive Payroll and Site Allocation Schedule",
                sampleName: "Estate Manager (EMP-001)",
                sampleAmount: 61452,
                samplePercentageOfTotal: 5.86,
                sampleSelectionRationale:
                  "Highest value item in the listing, representing the most material individual expenditure. Per ISA 530, this is classified as a 'Key Item' requiring 100% substantive testing due to its size relative to materiality.",
              },
            ],
            auditEvidenceRequestDocuments: [
              {
                evidence: [
                  "Employment Contract",
                  "3 Months Payslips (Oct-Dec)",
                  "Employer NI Recalculation",
                  "Bank Payment Proof",
                ],
                content:
                  "[DATE]\n\n[LEASEHOLDER_NAME]\n[LEASEHOLDER_ADDRESS]\n\n[MANAGING_AGENT_NAME]\n[MANAGING_AGENT_ADDRESS]\n\n**Subject: Section 22 Inspection Request - Supporting Documentation for Estate Manager**\n\nDear [MANAGING_AGENT_NAME],\n\nI am writing to request supporting documentation for a specific service charge item to complete substantive audit testing. This request follows my review of the Estate Manager detailed schedule provided for the 2024 service charge period.\n\nThis request is made pursuant to my statutory rights under **Section 22(1) of the Landlord and Tenant Act 1985**, which entitles a tenant to inspect the accounts, receipts, and other documents relevant to the service charges for their property.\n\n**Sampled Item: Estate Manager** (Amount: £61,452.00)\n\nFollowing my review of the detailed schedule, I have selected this item for substantive testing to verify its existence, accuracy, and reasonableness. This item is significantly above the materiality threshold and represents a major expenditure for the service charge fund. I require the following supporting documents:\n\na) **Employment Contract**\n   - **Specific requirement:** A copy of the signed contract verifying the annual gross salary of £61,452 and the 100% site allocation clause.\n   - **Purpose:** To verify that the role exists and that there is a formal contractual obligation to pay the specific amount charged to the fund.\n\nb) **3 Months Payslips (October - December 2024)**\n   - **Specific requirement:** Detailed payslips showing gross pay, National Insurance (NI) deductions, and employer contributions for the final quarter of 2024.\n   - **Purpose:** To confirm that payments occurred regularly and that the amounts recorded match the actual payroll outputs.\n\nc) **Employer NI Recalculation**\n   - **Specific requirement:** Documentary evidence or a breakdown of the mathematical verification that Employer NI matches 13.8% of gross salary above the secondary threshold.\n   - **Purpose:** To ensure the mathematical accuracy of statutory add-on costs charged to leaseholders.\n\nd) **Bank Payment Proof**\n   - **Specific requirement:** A BACS transfer report or bank statement snippet confirming the net pay was transferred from the service charge account to the employee.\n   - **Purpose:** To provide evidence that the transaction actually occurred and the cash has left the service charge fund for the intended purpose.\n\nThese documents will enable verification of the existence of the staff member, the accuracy of the payroll calculations, and compliance with the **RICS Professional Statement: Service Charges in Residential Property**, specifically ensuring that these costs do not overlap with the core management fee.\n\nUnder **Section 22(2) of the Landlord and Tenant Act 1985**, you are required to provide facilities for the inspection of these documents within 21 days of receipt of this notice. Electronic copies in PDF format are acceptable and may be sent to [EMAIL PLACEHOLDER].\n\nPlease note that under **Section 25** of the same Act, failure to comply with a Section 22 request without reasonable excuse is a summary offence. This request follows my previous request for detailed listings and is necessary to ensure transparency in the management of the service charge fund.\n\nIf you require any clarification regarding this request, please contact me within 3 working days. Otherwise, I look forward to receiving the documentation by [DATE + 21 DAYS]. Please confirm receipt of this letter within 3 working days.\n\nYours sincerely,\n\n[LEASEHOLDER_NAME]",
              },
            ],
            testingResults: [],
          },
        },
        datetime: "2026-02-01T15:41:13.899Z",
        interactionId:
          "v1_ChdFR0pfYWZHS0RKRzFuc0VQdEpyWXlRVRIXRzNSX2FjMk5GTnFYMjhvUDhmQ1prUWs",
      },
    ],
  },
};
