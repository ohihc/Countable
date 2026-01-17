import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ReviewsTwoToneIcon from "@mui/icons-material/ReviewsTwoTone";

import type { SessionMetadata, StreamResponse } from "@repo/shared-types";

type PendingPanelProps = {
  streamResponse: StreamResponse;
  metadata?: SessionMetadata;
};

export const PendingPanel = ({ streamResponse }: PendingPanelProps) => {
  return (
    <Card sx={{ width: "100%" }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Action Item
        </Typography>
        <Box sx={{ backgroundColor: "#f5f5f5", p: 2, borderRadius: 1 }}>
          <Typography variant="body1">{streamResponse.agent}</Typography>
          <Typography variant="body1">{streamResponse.message}</Typography>
        </Box>
        <Box>
          <Typography variant="body1">
            <pre>{JSON.stringify(streamResponse.data, null, 2)}</pre>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
