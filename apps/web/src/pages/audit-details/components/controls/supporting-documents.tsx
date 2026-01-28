import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import UploadFileTwoToneIcon from "@mui/icons-material/UploadFileTwoTone";
import Grid from "@mui/material/Grid";
import CopyAllIcon from "@mui/icons-material/CopyAll";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";
import RadioButtonUncheckedTwoToneIcon from "@mui/icons-material/RadioButtonUncheckedTwoTone";
import { styled } from "@mui/material/styles";

import type { AgentControlProps } from ".";
import { useAuditSession } from "../../../../hooks/useAuditSession";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export const SupportingDocuments = ({
  agentUpdate,
  sessionId,
  onProceed,
}: AgentControlProps) => {
  const { saveSessionFiles } = useAuditSession();

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const fileArray = Array.from(files);
    await saveSessionFiles(sessionId, fileArray);
    if (onProceed) {
      await onProceed();
    }
  };

  const getDocumentStatus = (requestedDoc: any) => {
    const hasAuditEvidence =
      requestedDoc.auditEvidence && requestedDoc.auditEvidence.length > 0;
    const isPendingUpload = requestedDoc.status == "pending_upload";
    const evidenceInProgress = isPendingUpload && hasAuditEvidence;

    return {
      hasAuditEvidence,
      isPendingUpload,
      evidenceInProgress,
    };
  };

  return (
    <Box sx={{ width: "100%", my: 2 }}>
      {agentUpdate.data.uiComponent.data.requests.map(
        (requestedDoc: any, idx: number) => {
          const { hasAuditEvidence, isPendingUpload, evidenceInProgress } =
            getDocumentStatus(requestedDoc);
          return (
            <Card key={requestedDoc.itemName} sx={{ mb: 2 }}>
              <CardContent>
                <Grid container spacing={4}>
                  <Grid size="grow">
                    <Typography
                      variant="h5"
                      fontFamily="DM Serif Display, serif"
                      fontSize={14}
                      color="text.secondary"
                      gutterBottom
                    >
                      Document #{idx + 1}
                    </Typography>
                    <Typography variant="h5" fontWeight={800} fontSize={18}>
                      {requestedDoc.itemName}
                      <Chip
                        label={
                          isPendingUpload && !hasAuditEvidence
                            ? "Pending Upload"
                            : isPendingUpload && hasAuditEvidence
                              ? "In Progress"
                              : "Done"
                        }
                        color={
                          isPendingUpload && !hasAuditEvidence
                            ? undefined
                            : isPendingUpload && hasAuditEvidence
                              ? "secondary"
                              : "success"
                        }
                        sx={{
                          mx: 2,
                        }}
                      />
                    </Typography>
                    {!hasAuditEvidence && (
                      <>
                        <Divider sx={{ my: 2 }} />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          gutterBottom
                        >
                          We have prepared a formal request letter on your
                          behalf. Please copy the template or{" "}
                          <Typography
                            variant="button"
                            color="secondary"
                            sx={{ cursor: "pointer", fontSize: "0.875rem" }}
                          >
                            download the document
                          </Typography>{" "}
                          to send to your property management company.
                        </Typography>
                        <Box sx={{ mt: 2, p: 2, bgcolor: "#f5f5f5" }}>
                          <Grid container spacing={2}>
                            <Grid size="grow">
                              <Typography
                                variant="caption"
                                display="block"
                                style={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {requestedDoc.requestTemplate}
                              </Typography>
                            </Grid>
                            <Grid size="auto">
                              <IconButton size="small">
                                <CopyAllIcon />
                              </IconButton>
                            </Grid>
                          </Grid>
                        </Box>
                      </>
                    )}
                  </Grid>
                  <Grid size="auto">
                    <Button
                      variant="contained"
                      color="secondary"
                      sx={{ mt: 2 }}
                      startIcon={<UploadFileTwoToneIcon />}
                      role={undefined}
                      component="label"
                      disabled={hasAuditEvidence}
                    >
                      {hasAuditEvidence
                        ? `Uploaded`
                        : `Upload ${requestedDoc.itemName}`}
                      <VisuallyHiddenInput
                        type="file"
                        onChange={(event) =>
                          handleFileUpload(event.target.files)
                        }
                      />
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
              {hasAuditEvidence && (
                <CardContent
                  sx={{
                    borderTop: 1,
                    borderColor: "#e5e5e5",
                  }}
                >
                  <Typography
                    variant="h5"
                    fontSize={14}
                    color="text.secondary"
                    fontWeight={600}
                    gutterBottom
                  >
                    Upload Audit Evidence
                  </Typography>
                  <Stepper orientation="vertical">
                    {[...requestedDoc.auditEvidence, "far"].map(
                      (evidence: any, idx: number) => (
                        <Step key={evidence} active>
                          <StepLabel
                            icon={
                              <RadioButtonUncheckedTwoToneIcon color="secondary" />
                            }
                          >
                            Evidence {idx + 1}
                          </StepLabel>
                          <StepContent>
                            <Typography fontWeight={700}>{evidence}</Typography>
                            <Box sx={{ my: 1 }}>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                gutterBottom
                              >
                                We have prepared a formal request letter on your
                                behalf. Please copy the template or{" "}
                                <Typography
                                  variant="button"
                                  color="secondary"
                                  sx={{
                                    cursor: "pointer",
                                    fontSize: "0.875rem",
                                  }}
                                >
                                  download the document
                                </Typography>{" "}
                                to send to your property management company.
                              </Typography>
                              <Box sx={{ mb: 2, p: 2, bgcolor: "#f5f5f5" }}>
                                <Grid container spacing={2}>
                                  <Grid size="grow">
                                    <Typography
                                      variant="caption"
                                      display="block"
                                      style={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                      }}
                                    >
                                      {requestedDoc.requestTemplate}
                                    </Typography>
                                  </Grid>
                                  <Grid size="auto">
                                    <IconButton size="small">
                                      <CopyAllIcon />
                                    </IconButton>
                                  </Grid>
                                </Grid>
                              </Box>
                              <Button
                                variant="contained"
                                color="secondary"
                                startIcon={<UploadFileTwoToneIcon />}
                                role={undefined}
                                component="label"
                              >
                                Upload
                                <VisuallyHiddenInput
                                  type="file"
                                  onChange={(event) =>
                                    handleFileUpload(event.target.files)
                                  }
                                />
                              </Button>
                            </Box>
                          </StepContent>
                        </Step>
                      ),
                    )}
                  </Stepper>
                </CardContent>
              )}
            </Card>
          );
        },
      )}
    </Box>
  );
};
