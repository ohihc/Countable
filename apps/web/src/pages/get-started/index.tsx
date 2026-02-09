import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import GitHubIcon from "@mui/icons-material/GitHub";
import DownloadIcon from "@mui/icons-material/Download";
import { useDropzone } from "react-dropzone";
import { useAuditSession } from "../../hooks/useAuditSession";
import { useAnalytics } from "../../hooks/useAnalytics";

export const GetStartedPage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const navigate = useNavigate();

  // Session management
  const {
    createSession,
    saveSessionFiles,
    isLoading: isCreatingSession,
    error: sessionError,
  } = useAuditSession();
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Loading and error states
  const isLoading = isCreatingSession;
  const error = sessionError;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      setSessionId(null); // Reset session when new files selected
    },
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "application/pdf": [".pdf"],
    },
    multiple: false,
  });

  const { trackEvent } = useAnalytics();

  const handleCreateSession = async () => {
    if (files.length === 0) return;

    const newSessionId = await createSession();
    if (newSessionId) {
      setSessionId(newSessionId);

      try {
        await saveSessionFiles(newSessionId, files);
      } catch (error) {
        console.error("[Session] Failed to save files:", error);
      }

      navigate(`/audits/${newSessionId}`);
    }
  };

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        my: 4,
      }}
    >
      <Card sx={{ minWidth: 320 }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={4}>
            <Typography variant="h3">
              Your service charge increased — let's investigate
            </Typography>
            <Box
              {...getRootProps()}
              sx={{
                border: "2px dashed",
                borderColor: isDragActive ? "primary.main" : "grey.300",
                borderRadius: 2,
                p: 4,
                textAlign: "center",
                cursor: "pointer",
                bgcolor: isDragActive ? "action.hover" : "background.paper",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "action.hover",
                },
              }}
            >
              <input {...getInputProps()} />
              <CloudUploadIcon
                sx={{ fontSize: 48, color: "primary.main", mb: 2 }}
              />
              <Typography variant="body1" gutterBottom>
                {isDragActive
                  ? "Drop your file(s) here"
                  : "Upload your service charge statement or management accounts"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Drag & drop or click to browse (PDF, Images)
              </Typography>
              {files.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="secondary">
                    {files.length} file(s) selected:
                  </Typography>
                  {files.map((file, index) => (
                    <Typography
                      key={index}
                      variant="caption"
                      display="block"
                      color="text.secondary"
                      fontFamily="DM Serif Display, serif"
                    >
                      {file.name}
                    </Typography>
                  ))}
                </Box>
              )}
            </Box>

            {/* Error Message */}
            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}

            {/* Start Audit Button */}
            <Button
              variant="contained"
              size="large"
              fullWidth
              disabled={files.length === 0 || isLoading || !!sessionId}
              loading={isLoading}
              onClick={handleCreateSession}
              startIcon={isLoading ? <CircularProgress size={20} /> : null}
            >
              {isLoading
                ? "Creating Session..."
                : sessionId
                  ? "Session Created"
                  : "Create Session"}
            </Button>

            <Typography variant="body1">
              ✨ Our AI will audit your documents and highlight any
              discrepancies or unusual charges.
            </Typography>

            {import.meta.env.VITE_MOCK_ENABLED === "true" && (
              <Alert
                variant="outlined"
                severity="info"
                sx={{
                  borderRadius: 0,
                  border: 0,
                  borderLeft: 4,
                  borderColor: "info.main",
                  maxWidth: 638,
                }}
              >
                <Typography
                  variant="h5"
                  fontSize={16}
                  fontWeight={600}
                  gutterBottom
                >
                  Demo Mode: On
                </Typography>
                <Typography fontSize={14} sx={{ mb: 2 }}>
                  This demo uses pre-recorded Gemini API responses for instant
                  playback and cost efficiency.
                </Typography>
                <Stack spacing={1.5} direction={{ xs: "column", sm: "row" }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<DownloadIcon />}
                    href="/sample-data.zip"
                    download="sample-data.zip"
                    onClick={() => {
                      trackEvent("click_download_sample_pdf");
                    }}
                    color="secondary"
                  >
                    Download Sample PDF for Testing
                  </Button>

                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<GitHubIcon />}
                    href="https://github.com/ohihc/Countable"
                    target="_blank"
                    color="secondary"
                    onClick={() => {
                      trackEvent("click_github_link");
                    }}
                  >
                    Clone for Live Audits
                  </Button>
                </Stack>
              </Alert>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};
