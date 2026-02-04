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
import CheckCircleTwoToneIcon from "@mui/icons-material/CheckCircleTwoTone";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import LightbulbTwoToneIcon from "@mui/icons-material/LightbulbTwoTone";
import FlagIcon from "@mui/icons-material/Flag";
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

  const getDocumentStatus = (
    requestedDoc: any,
    allAuditEvidence: any,
    allTestingResults: any,
  ) => {
    const isListingUploaded = requestedDoc.status === "uploaded";
    const flaggedItem = requestedDoc.flaggedItemName;
    const auditEvidence = (allAuditEvidence || []).filter(
      (evidence: any) => evidence.flaggedItemName === flaggedItem,
    );
    const hasAuditEvidence = auditEvidence.length > 0;
    const isPendingUpload =
      isListingUploaded &&
      auditEvidence.filter(
        (evidence: any) => evidence.status === "pending_upload",
      ).length > 0;
    const evidenceInProgress = isPendingUpload && hasAuditEvidence;

    const testResult =
      Array.isArray(allTestingResults) &&
      allTestingResults.find(
        (result: any) =>
          result.flaggedItemName === requestedDoc.flaggedItemName,
      );

    console.log({
      isListingUploaded,
      hasAuditEvidence,
      auditEvidence,
      isPendingUpload,
      evidenceInProgress,
      testResult,
    });

    return {
      isListingUploaded,
      hasAuditEvidence,
      auditEvidence,
      isPendingUpload,
      evidenceInProgress,
      testResult,
    };
  };

  return (
    <Box sx={{ width: "100%", my: 2 }}>
      {agentUpdate.data.uiComponentData.detailedListings.map(
        (requestedDoc: any, idx: number) => {
          const {
            isListingUploaded,
            auditEvidence,
            hasAuditEvidence,
            isPendingUpload,
            testResult,
          } = getDocumentStatus(
            requestedDoc,
            agentUpdate.data.uiComponentData.auditEvidence,
            agentUpdate.data.uiComponentData.testingResults,
          );
          return (
            <Card key={`${requestedDoc.itemName}-${idx}`} sx={{ mb: 2 }}>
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
                    <Typography
                      variant="h5"
                      fontWeight={800}
                      fontSize={18}
                      gutterBottom
                    >
                      {requestedDoc.listingName}
                    </Typography>
                    <Chip
                      label={
                        !isListingUploaded && !hasAuditEvidence
                          ? "Pending Upload"
                          : isPendingUpload && hasAuditEvidence
                            ? "In Progress"
                            : "Done"
                      }
                      color={
                        !isListingUploaded && !hasAuditEvidence
                          ? undefined
                          : isPendingUpload && hasAuditEvidence
                            ? "warning"
                            : "success"
                      }
                    />
                    {!isListingUploaded && !hasAuditEvidence && (
                      <>
                        <Divider sx={{ my: 2 }} />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          gutterBottom
                        >
                          We have prepared a formal request letter on your
                          behalf. Please{" "}
                          <Typography
                            sx={{ cursor: "pointer", fontSize: "0.875rem" }}
                            variant="button"
                            color="secondary"
                            onClick={() => {
                              window.open(
                                `/documents/listing-request/${sessionId}`,
                                "_blank",
                              );
                            }}
                          >
                            download the document
                          </Typography>{" "}
                          and send to your property management company.
                        </Typography>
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
                      {hasAuditEvidence ? `Uploaded` : `Upload`}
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
                    fontWeight={600}
                    gutterBottom
                  >
                    Upload Audit Evidence
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                  >
                    We have prepared a formal request letter on your behalf.
                    Please{" "}
                    <Typography
                      sx={{ cursor: "pointer", fontSize: "0.875rem" }}
                      variant="button"
                      color="secondary"
                      onClick={() => {
                        window.open(
                          `/documents/evidence-request/${sessionId}`,
                          "_blank",
                        );
                      }}
                    >
                      download the document
                    </Typography>{" "}
                    and send to your property management company.
                  </Typography>
                  <Stepper orientation="vertical">
                    {auditEvidence.map((evidence: any, idx: number) => (
                      <Step key={evidence.name} active>
                        <StepLabel
                          icon={
                            evidence.status === "uploaded" ? (
                              <CheckCircleTwoToneIcon color="success" />
                            ) : (
                              <RadioButtonUncheckedTwoToneIcon color="secondary" />
                            )
                          }
                        >
                          Evidence #{idx + 1}
                        </StepLabel>
                        <StepContent>
                          <Typography
                            fontWeight={700}
                            color={
                              evidence.status === "uploaded"
                                ? "text.secondary"
                                : "text.primary"
                            }
                          >
                            {evidence.status === "uploaded" ? (
                              <s>
                                {evidence.name} {`${evidence.sampleName ? `for ${evidence.sampleName}` : ""}`}
                              </s>
                            ) : (
                              `${evidence.name} ${evidence.sampleName ? `for ${evidence.sampleName}` : ""}`
                            )}
                          </Typography>
                          {evidence.status !== "uploaded" && (
                            <>
                              <Typography
                                color="text.secondary"
                                fontSize={14}
                                sx={{
                                  p: 1,
                                  mt: 1,
                                  mb: 2,
                                  backgroundColor: "#f5f5f5",
                                }}
                              >
                                {evidence.specificRequirement}
                              </Typography>
                              <Button
                                variant="contained"
                                color="secondary"
                                startIcon={<UploadFileTwoToneIcon />}
                                role={undefined}
                                component="label"
                                disabled={evidence.status === "uploaded"}
                              >
                                {evidence.status === "uploaded"
                                  ? "Uploaded"
                                  : "Upload"}
                                <VisuallyHiddenInput
                                  type="file"
                                  onChange={(event) =>
                                    handleFileUpload(event.target.files)
                                  }
                                />
                              </Button>
                            </>
                          )}
                        </StepContent>
                      </Step>
                    ))}
                  </Stepper>
                  {testResult && (
                    <Alert
                      variant="outlined"
                      severity="warning"
                      icon={<LightbulbTwoToneIcon color="warning" />}
                      sx={{
                        borderRadius: 0,
                        border: 0,
                        borderLeft: 4,
                        borderColor: "warning.main",
                        my: 3,
                        color: "text.secondary",
                      }}
                    >
                      <AlertTitle color="text.primary" sx={{ mb: 2 }}>
                        <Box>Preliminary Test Results</Box>
                        <Chip
                          label={`Confidence ${testResult.confidence}%`}
                          size="small"
                        />
                      </AlertTitle>
                      <Typography variant="body2" fontFamily="DM Serif Display">
                        Partial Findings
                      </Typography>
                      <ul>
                        {testResult.partialFindings.map(
                          (finding: string, fIdx: number) => (
                            <li key={fIdx}>
                              <Typography variant="body2">{finding}</Typography>
                            </li>
                          ),
                        )}
                      </ul>
                      <Divider sx={{ my: 2 }} />
                      <Box display="flex" alignItems="center">
                        <FlagIcon
                          color="error"
                          sx={{ width: 16, display: "inline", mr: 0.5 }}
                        />
                        <Typography
                          variant="body2"
                          fontFamily="DM Serif Display"
                        >
                          Red Flags
                        </Typography>
                      </Box>
                      <ul>
                        {testResult.redFlags.map(
                          (finding: string, rfIdx: number) => (
                            <li key={rfIdx}>
                              <Typography variant="body2">{finding}</Typography>
                            </li>
                          ),
                        )}
                      </ul>
                    </Alert>
                  )}
                </CardContent>
              )}
            </Card>
          );
        },
      )}
    </Box>
  );
};
