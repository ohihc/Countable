import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";

import type { AuditStreamUpdate } from "@repo/shared-types";
import { DataReview } from "./data-review";

export type AgentControlProps = {
  agentUpdate: AuditStreamUpdate;
};

export const AgentControl = ({ agentUpdate }: AgentControlProps) => {
  const Control = () => {
    switch (agentUpdate.data?.uiComponent?.type || "") {
      case "parsed_data_review":
        return <DataReview agentUpdate={agentUpdate} />;
      default:
        return <></>;
    }
  };

  const title = () => {
    switch (agentUpdate.data?.uiComponent?.type || "") {
      case "parsed_data_review":
        return "Review Uploaded Data";
    }
  };

  return (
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
        <Button variant="contained" color="secondary" sx={{ my: 2 }}>
          Confirm to Continue
        </Button>
        <Divider sx={{ mb: 2 }} />
        <Control />
      </CardContent>
    </Card>
  );
};
