import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { AgentControlProps } from ".";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";

export const ThresholdViolationReview = ({
  agentUpdate,
}: AgentControlProps) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="body2"
        fontFamily="DM Serif Display"
        color="text.secondary"
      >
        Assessment Summary
      </Typography>
      <Typography variant="body1" gutterBottom fontWeight={600}>
        {agentUpdate.data.uiComponentData.summary}
      </Typography>
      <Typography
        variant="body2"
        fontFamily="DM Serif Display"
        color="text.secondary"
      >
        Materiality Threshold
      </Typography>
      <Typography variant="body1" gutterBottom fontWeight={600}>
        £{agentUpdate.data.uiComponentData.thresholdAmount.toFixed(2)} (
        {agentUpdate.data.uiComponentData.threshold * 100}%)
      </Typography>
      {agentUpdate.data.uiComponentData.violations.map((violation: any) => (
        <Alert
          severity="warning"
          sx={{ my: 2 }}
          key={`violation-${violation.name}`}
        >
          <AlertTitle>
            {violation.category} - {violation.name}
          </AlertTitle>
          <Typography>Amount: £{violation.amount}</Typography>
        </Alert>
      ))}
    </Box>
  );
};
