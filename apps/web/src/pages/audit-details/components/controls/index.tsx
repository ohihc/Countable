import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Box from "@mui/material/Box";

import type { AuditStreamUpdate } from "@repo/shared-types";
import { DataReview } from "./data-review";
import { ThresholdViolationReview } from "./threshold-violation-review";
import { SupportingDocuments } from "./supporting-documents";
import { TestingResultsReview } from "./testing-results-review";
import { FinalReport } from "./final-report";

export type AgentControlProps = {
  agentUpdate: AuditStreamUpdate;
  sessionId: string;
  onProceed?: () => Promise<void>;
};

export const AgentControl = ({
  agentUpdate,
  sessionId,
  onProceed,
}: AgentControlProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const Control = () => {
    switch (agentUpdate.data?.uiComponent?.type || "") {
      case "parsed_data_review":
        return <DataReview agentUpdate={agentUpdate} sessionId={sessionId} />;
      case "threshold_violation_report":
        return (
          <ThresholdViolationReview
            agentUpdate={agentUpdate}
            sessionId={sessionId}
          />
        );
      case "document_upload_prompt":
        return (
          <SupportingDocuments
            agentUpdate={agentUpdate}
            sessionId={sessionId}
            onProceed={onProceed}
          />
        );
      case "testing_results_review":
        return (
          <TestingResultsReview
            agentUpdate={agentUpdate}
            sessionId={sessionId}
          />
        );
      case "final_report":
        return <FinalReport agentUpdate={agentUpdate} sessionId={sessionId} />;
      default:
        return <></>;
    }
  };

  const title = () => {
    switch (agentUpdate.data?.uiComponent?.type || "") {
      case "parsed_data_review":
        return "Review Uploaded Data";
      case "threshold_violation_report":
        return "Risk Assessment";
      case "document_upload_prompt":
        return "Supporting Document to Investigate";
      case "testing_results_review":
        return "Audit Results Review";
      case "final_report":
        return "Completion";
    }
  };

  return (
    <Box>
      <Card>
        <CardContent>
          <Typography
            variant="h4"
            fontFamily="Roboto"
            fontWeight={800}
            gutterBottom
          >
            {title()}
          </Typography>
          <Typography
            variant="h5"
            fontFamily="DM Serif Display, serif"
            fontSize={16}
            gutterBottom
            color="text.secondary"
          >
            "{agentUpdate.data.message}"
          </Typography>
          {agentUpdate.data?.uiComponent?.type !== "document_upload_prompt" &&
            agentUpdate.data?.uiComponent?.type !== "final_report" && (
              <>
                <Divider sx={{ my: 2 }} />
                <Control />
                <Button
                  variant="contained"
                  color="secondary"
                  sx={{ my: 2 }}
                  loading={isLoading}
                  onClick={async () => {
                    if (onProceed) {
                      setIsLoading(true);
                      await onProceed();
                      setIsLoading(false);
                    }
                  }}
                >
                  Confirm to Continue
                </Button>
              </>
            )}
          {agentUpdate.data?.uiComponent?.type !== "final_report" && (
            <Alert
              variant="outlined"
              icon={<AutoAwesomeIcon color="secondary" />}
              sx={{
                borderRadius: 0,
                border: 0,
                borderLeft: 4,
                borderColor: "secondary.main",
                color: "text.secondary",
                my: 2,
              }}
            >
              <AlertTitle color="primary">What's Next?</AlertTitle>
              {agentUpdate.data?.uiComponent?.type === "document_upload_prompt"
                ? `Our analysis has identified several service charge items that require 
supporting documentation to complete verification. To proceed with a 
comprehensive audit, we recommend requesting these documents from your 
property management company.`
                : agentUpdate.data.nextInteractionGoal}
            </Alert>
          )}
          {agentUpdate.data?.uiComponent?.type === "final_report" && (
            <>
              <Divider sx={{ my: 2 }} />
              <Control />
            </>
          )}
        </CardContent>
      </Card>
      {agentUpdate.data?.uiComponent?.type === "document_upload_prompt" && (
        <Control />
      )}
    </Box>
  );
};
