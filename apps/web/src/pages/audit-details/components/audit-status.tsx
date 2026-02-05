import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import AutoAwesomeTwoToneIcon from "@mui/icons-material/AutoAwesomeTwoTone";
import Stack from "@mui/material/Stack";
import type {
  AuditSession,
  SessionMetadata,
  StreamResponse,
} from "@repo/shared-types";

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
    </Box>
  );
};
