import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { useAuditSession } from "../../hooks/useAuditSession";

export const AuditDetailPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { session, isLoading } = useAuditSession(sessionId);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!session) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" color="error">
          Session not found
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        my: 4,
        mx: 6,
      }}
    >
      <Card sx={{ width: "100%" }}>
        <Typography variant="h3" gutterBottom>
          Audit Session
        </Typography>
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </Card>
    </Box>
  );
};
