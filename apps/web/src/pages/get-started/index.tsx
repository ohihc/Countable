import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useDropzone } from "react-dropzone";
import { useFileUpload } from "../../hooks/useFileUpload";
import { useAuditSession } from "../../hooks/useAuditSession";
import { useFirebaseFunction } from "../../hooks/useFirebaseFunction";

export const GetStartedPage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const navigate = useNavigate();
  const { callFunction } = useFirebaseFunction();

  // Composition: File processing + Session management
  const {
    processFiles,
    isProcessing,
    error: fileError,
    reset: resetFiles,
  } = useFileUpload();
  const {
    createSession,
    isLoading: isCreatingSession,
    error: sessionError,
  } = useAuditSession();
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Combined loading and error states
  const isLoading = isProcessing || isCreatingSession;
  const error = fileError || sessionError;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      setSessionId(null); // Reset session when new files selected
      resetFiles(); // Reset file processing errors
    },
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    multiple: true,
  });

  const handleCreateSession = async () => {
    if (files.length === 0) return;

    // Step 1: Process files
    const processedFiles = await processFiles(files);
    if (!processedFiles) return; // Error handled by useFileUpload

    // Step 2: Create session with processed files
    const newSessionId = await createSession(processedFiles);
    if (newSessionId) {
      setSessionId(newSessionId);
      // Step 3: Navigate to detail page
      navigate(`/audits/${newSessionId}`);
    }
  };

  useEffect(() => {
    (async () => {
      const result = await callFunction<Record<string, unknown>>("healthCheck");
      console.log("Health check result:", result);
    })();
  }, []);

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
                <Typography variant="body2" color="success.main">
                  {files.length} file(s) selected:
                </Typography>
                {files.map((file, index) => (
                  <Typography
                    key={index}
                    variant="caption"
                    display="block"
                    color="text.secondary"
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
            ✨ Our AI will audit your documents and highlight any discrepancies
            or unusual charges.
          </Typography>
        </Stack>
      </Card>
    </Box>
  );
};
