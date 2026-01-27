import Typography from "@mui/material/Typography";
import AutoAwesomeTwoToneIcon from "@mui/icons-material/AutoAwesomeTwoTone";
import Stack from "@mui/material/Stack";
import type {
  AuditSession,
  SessionMetadata,
  StreamResponse,
} from "@repo/shared-types";

type AuditStatusProps = {
  auditSession: AuditSession;
  streamResponse: StreamResponse | null;
  metadata?: SessionMetadata;
};
export const AuditStatus = ({ auditSession }: AuditStatusProps) => {
  return (
    <div>
      {/* <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}> */}
      {/* <AutoAwesomeTwoToneIcon color="secondary" /> */}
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
      {/* </Stack> */}
      {/* <Typography
        variant="subtitle2"
        sx={{
          color: "text.secondary",
          borderLeft: 3,
          borderColor: "text.secondary",
          pl: 1,
        }}
      >
        🤖 Agent: {streamResponse?.agent}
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
        💬 {streamResponse?.message}
      </Typography> */}
    </div>
  );
};
