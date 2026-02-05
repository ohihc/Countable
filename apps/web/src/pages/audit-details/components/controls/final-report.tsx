import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";
import type { AgentControlProps } from ".";

const ReportTemplates = [
  {
    tabLabel: "Executive Summary",
    contentKey: "executiveSummary",
    contents: [
      {
        key: "overallSummary",
        label: "Overall Summary",
        type: "paragraph",
        pre: [
          {
            key: "overallOpinion",
            label: "Overall Opinion",
            type: "chip",
          },
          {
            key: "confidenceLevel",
            label: "Confidence Level",
            type: "chip",
            valueType: "percentage",
          },
        ],
      },
      {
        key: "keyFindings",
        label: "Key Findings",
        type: "list",
      },
      {
        key: "numbers",
        label: "Key Numbers",
        type: "table",
        tableContent: [
          {
            label: "Total Claimed Amount",
            dataKey: "totalClaimedAmount",
            type: "currency",
          },
          {
            label: "Total Evidenced Amount",
            dataKey: "totalEvidencedAmount",
            type: "currency",
          },
          {
            label: "Total Discrepancy",
            dataKey: "totalDiscrepancy",
            type: "currency",
          },
          {
            label: "Discrepancy Percentage",
            dataKey: "discrepancyPercentage",
            type: "percentage",
          },
          {
            label: "Potential Savings",
            dataKey: "potentialSavings",
            type: "currency",
          },
        ],
      },
      {
        key: "recommendedAction",
        label: "Recommended Action",
        type: "chip",
      },
    ],
  },
  {
    tabLabel: "Audit Findings",
    contentKey: "detailedFindings",
    contents: [
      {
        key: "itemsInvestigated",
        label: "Items Investigated",
        type: "arrayObject",
        contents: [
          {
            key: "itemName",
            label: "Tested Item Name",
            type: "subParagraph",
          },
          {
            key: "category",
            label: "Tested Item Category",
            type: "subParagraph",
          },
          {
            key: "findings",
            label: "Findings",
            type: "paragraph",
            pre: [
              {
                key: "testResult",
                label: "Test Result",
                type: "chip",
              },
              {
                key: "evidenceQuality",
                label: "Evidence Quality",
                type: "chip",
              },
            ],
          },
          {
            key: "evidenceReceived",
            label: "Evidence Received",
            type: "list",
          },
          {
            key: "redFlags",
            label: "Red Flags",
            type: "list",
          },
          {
            key: "itemRecommendation",
            label: "What to do next",
            type: "chip",
          },
        ],
      },
    ],
  },
  {
    tabLabel: "Market Comparisons",
    contentKey: "marketComparisons",
    contents: [
      {
        key: "marketComparisonsSummary",
        label: "Market Comparisons Summary",
        type: "paragraph",
        pre: [
          {
            key: "marketOverallPosition",
            label: "Overall Market Position",
            type: "chip",
          },
        ],
      },
      {
        key: "numbers",
        label: "Key Numbers",
        type: "table",
        tableContent: [
          {
            label: "Total Variance",
            dataKey: "marketTotalVariance",
            type: "currency",
          },
          {
            label: "Tested Items Above Market Average",
            dataKey: "marketItemsAboveMarket",
            type: "string",
          },
          {
            label: "Tested Items Within Market Average",
            dataKey: "marketItemsWithinMarket",
            type: "string",
          },
          {
            label: "Tested Items Below Market Average",
            dataKey: "marketItemsBelowMarket",
            type: "string",
          },
        ],
      },
      {
        key: "marketKeyComparisons",
        label: "Key Comparisons",
        type: "list",
      },
    ],
  },
  {
    tabLabel: "Audit Methodology",
    contentKey: "auditMethodology",
    contents: [
      {
        key: "samplingApproach",
        label: "Sampling Approach",
        type: "paragraph",
        pre: [
          {
            key: "materialityThreshold",
            label: "Materiality Threshold",
            type: "chip",
            valueType: "currency",
          },
        ],
      },
      {
        key: "evidenceHierarchy",
        label: "Evidence Hierarchy",
        type: "paragraph",
      },
      {
        key: "methodologyStandards",
        label: "Audit Standards References",
        type: "list",
      },
      {
        key: "glossary",
        label: "Glossary",
        type: "arrayTable",
        rowLabel: "term",
        rowValue: "definition",
      },
    ],
  },
  {
    tabLabel: "Action Plan",
    contentKey: "actionPlan",
    contents: [
      {
        key: "actionPlanSteps",
        label: "Action Plan",
        type: "actionList",
      },
    ],
  },
];

export const FinalReport = ({ agentUpdate }: AgentControlProps) => {
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const reportData = {
    ...agentUpdate.data.uiComponentData,
  };

  const renderComponent = (contents: any[], object?: any) => {
    const data = object ? object : reportData;
    return contents.map((content) => {
      switch (content.type) {
        case "paragraph":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              {content.pre && (
                <Box sx={{ my: 2 }}>
                  {content.pre.map((preItem: any) => {
                    switch (preItem.type) {
                      case "chip":
                        const value =
                          preItem.valueType === "percentage"
                            ? `${data[preItem.key]}%`
                            : preItem.valueType === "currency"
                              ? `£${data[preItem.key]}`
                              : data[preItem.key];
                        return (
                          <Box
                            key={preItem.key}
                            sx={{ display: "inline-block", mr: 2 }}
                          >
                            <Chip sx={{my: 1}} label={`${preItem.label}: ${value}`} />
                          </Box>
                        );
                      default:
                        return null;
                    }
                  })}
                </Box>
              )}
              <Typography gutterBottom>{data[content.key]}</Typography>
            </Box>
          );
        case "subParagraph":
          return (
            <Box key={content.key} sx={{ mb: 2 }}>
              <Typography
                variant="subtitle2"
                gutterBottom
                color="text.secondary"
              >
                {content.label}
              </Typography>
              <Typography>{data[content.key]}</Typography>
            </Box>
          );
        case "chip":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              <Chip label={data[content.key]} />
            </Box>
          );
        case "list":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              <ul>
                {data[content.key].map((item: string, index: number) => (
                  <li key={`${item}-${index}`}>
                    <Typography>{item}</Typography>
                  </li>
                ))}
              </ul>
            </Box>
          );
        case "table":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              <Box
                component="table"
                sx={{ width: "100%", borderCollapse: "collapse" }}
              >
                <Box component="tbody">
                  {(content.tableContent || []).map((row: any) => {
                    if (!data[row.dataKey]) {
                      return null;
                    }
                    let displayValue = data[row.dataKey];
                    if (row.type === "currency") {
                      displayValue = `£${displayValue}`;
                    } else if (row.type === "percentage") {
                      displayValue = `${displayValue}%`;
                    }
                    return (
                      <Box
                        component="tr"
                        key={row.dataKey}
                        sx={{
                          borderBottom: 1,
                          borderColor: "divider",
                        }}
                      >
                        <Box component="td" sx={{ py: 1 }}>
                          {row.label}
                        </Box>
                        <Box
                          component="td"
                          sx={{
                            py: 1,
                            fontWeight: 600,
                            textAlign: "right",
                          }}
                        >
                          {displayValue}
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </Box>
          );
        case "arrayObject":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              <Divider sx={{ my: 2 }} />
              {data[content.key].map((item: any) =>
                renderComponent(content.contents, item),
              )}
            </Box>
          );
        case "arrayTable":
          return (
            <Box key={content.key} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                gutterBottom
              >
                {content.label}
              </Typography>
              <Box
                component="table"
                sx={{ width: "100%", borderCollapse: "collapse" }}
              >
                <Box component="tbody">
                  {data[content.key].map((item: any, idx: number) => (
                    <Box
                      component="tr"
                      key={`${content.key}-row-${idx}`}
                      sx={{
                        borderBottom: 1,
                        borderColor: "divider",
                      }}
                    >
                      <Box
                        component="td"
                        sx={{ py: 1, fontWeight: 600, pr: 2 }}
                      >
                        {item[content.rowLabel]}
                      </Box>
                      <Box
                        component="td"
                        sx={{
                          py: 1,
                        }}
                      >
                        {item[content.rowValue]}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          );
        case "actionList":
          return (
            <Box key={content.key} sx={{ mb: 2 }}>
              <Typography
                variant="h4"
                fontFamily="DM Serif Display"
                sx={{ mb: 2 }}
              >
                {content.label}
              </Typography>
              <Stepper orientation="vertical">
                {data[content.key].map((action: any, idx: number) => (
                  <Step key={`action-item-${idx}`} active>
                    <StepLabel>{action.action}</StepLabel>
                    <StepContent>
                      <Typography gutterBottom color="text.secondary">
                        Timeline: {action.timeline}
                      </Typography>
                      <Chip label={`Priority: ${action.priority}`} />
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </Box>
          );
        default:
          return null;
      }
    });
  };

  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>
        Final Audit Result
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={selectedTab}
          onChange={(_, value) => setSelectedTab(value)}
          aria-label="final report tabs"
          variant="scrollable"
          scrollButtons={false}
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "secondary.main",
            },
            ".Mui-selected": {
              color: "secondary.main",
            },
          }}
        >
          {ReportTemplates.map((template) => (
            <Tab key={template.contentKey} label={template.tabLabel} />
          ))}
        </Tabs>
      </Box>
      <Box role="tabpanel" paddingY={3}>
        {renderComponent(ReportTemplates[selectedTab].contents)}
      </Box>
    </Box>
  );
};
