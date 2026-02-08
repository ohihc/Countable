import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import InfoIcon from "@mui/icons-material/Info";
import type { AuditSession, SessionMetadata } from "@repo/shared-types";

type AuditStatusProps = {
  auditSession: AuditSession;
  metadata?: SessionMetadata;
};
export const AuditStatus = ({ auditSession }: AuditStatusProps) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h4" gutterBottom>
        Case Details
      </Typography>
      <Typography
        variant="subtitle2"
        sx={{
          color: "text.secondary",
          borderLeft: 3,
          borderColor: "text.secondary",
          pl: 1,
        }}
      >
        # {auditSession.id}
      </Typography>
      {import.meta.env.VITE_MOCK_ENABLED === "true" && (
        <Chip
          icon={<InfoIcon />}
          size="small"
          color="secondary"
          sx={{ mt: 2 }}
          label="Demo Mode: On"
        />
      )}
    </Box>
  );
};
