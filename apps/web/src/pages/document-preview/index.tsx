import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Button from "@mui/material/Button";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import Snackbar from "@mui/material/Snackbar";
import SnackbarContent from "@mui/material/SnackbarContent";
import Markdown from "react-markdown";
import LightbulbTwoToneIcon from "@mui/icons-material/LightbulbTwoTone";
import { useAuditSession } from "../../hooks/useAuditSession";
import { AuditStatus } from "../audit-details/components/audit-status";

// @ts-ignore
enum DocumentType {
  ListingRequest = "listing-request",
  EvidenceRequest = "evidence-request",
}

export const DocumentPreviewPage = () => {
  const { sessionId, documentType } = useParams<{
    sessionId: string;
    documentType: DocumentType;
  }>();
  const { session } = useAuditSession(sessionId);
  const markdownRef = useRef<HTMLDivElement>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const addInlineStyles = (html: string): string => {
    const styledHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; font-size: 14px; line-height: 1.6; color: #333;">
        ${html}
      </div>
    `;
    return styledHtml;
  };

  const handleCopy = async () => {
    if (!markdownRef.current) return;

    try {
      const htmlContent = markdownRef.current.innerHTML;

      const styledHtml = addInlineStyles(htmlContent);

      const plainText = markdownRef.current.innerText;

      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([styledHtml], { type: "text/html" }),
          "text/plain": new Blob([plainText], { type: "text/plain" }),
        }),
      ]);

      // Show success feedback
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      // Fallback to plain text copy if HTML copy fails
      try {
        const plainText = markdownRef.current?.innerText || "";
        await navigator.clipboard.writeText(plainText);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      } catch (fallbackErr) {
        console.error("Copy failed:", fallbackErr);
        alert("Failed to copy to clipboard. Please try again.");
      }
    }
  };

  const documentRequestUpdate =
    documentType === DocumentType.ListingRequest
      ? (session?.agentUpdates || []).find(
          (update) =>
            update.status === "processed" &&
            update.data.uiComponent === "document_upload_prompt" &&
            update.data.uiComponentData.auditEvidence.length === 0,
        )
      : (session?.agentUpdates || []).find(
          (update) =>
            update.status === "processed" &&
            update.data.uiComponent === "document_upload_prompt" &&
            update.data.uiComponentData.auditEvidence.length > 0,
        );

  if (!session) {
    return <></>;
  }

  return (
    <Box
      sx={{
        flex: 1,
        p: 3,
        maxWidth: "100vw",
      }}
    >
      <AuditStatus auditSession={session} metadata={session.metadata} />
      <Card sx={{ my: 2 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Document Preview
          </Typography>
          <Typography variant="h3" gutterBottom>
            {documentType === DocumentType.ListingRequest
              ? "Listing Request Document"
              : documentType === DocumentType.EvidenceRequest
                ? "Audit Evidence Request Document"
                : "Unknown Document Type"}
          </Typography>
          <Button
            startIcon={copySuccess ? <CheckIcon /> : <ContentCopyIcon />}
            color="secondary"
            variant="contained"
            sx={{ my: 2 }}
            onClick={handleCopy}
            disabled={copySuccess}
          >
            {copySuccess ? "Copied!" : "Copy to Clipboard"}
          </Button>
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
            }}
          >
            <AlertTitle>Action Required: Review & Customise</AlertTitle>
            This generated draft includes placeholder text (shown in
            [BRACKETS]). Please copy the content, replace the placeholders with
            your actual details, and verify all information before sending.
          </Alert>
          <Alert
            variant="outlined"
            severity="info"
            sx={{
              borderRadius: 0,
              border: 0,
              borderLeft: 4,
              borderColor: "info.main",
              my: 3,
            }}
          >
            <AlertTitle>GDPR & Data Privacy</AlertTitle>
            When sharing this document or any financial breakdown, please ensure
            that sensitive personal data (such as other residents' names or
            unrelated private information) is anonymised or redacted where
            appropriate to comply with GDPR regulations.
          </Alert>
          <div ref={markdownRef}>
            <Markdown>
              {documentType === DocumentType.ListingRequest
                ? documentRequestUpdate?.data.uiComponentData
                    .detailedListingsRequestDocument || ""
                : documentRequestUpdate?.data.uiComponentData
                    .auditEvidenceRequestDocuments[0].content || ""}
            </Markdown>
          </div>
        </CardContent>
      </Card>
      <Snackbar
        open={copySuccess}
        color="success"
      >
        <SnackbarContent
          message="Copied to Clipboard"
          action={<CheckIcon sx={{ color: "white" }} />}
          sx={{
            backgroundColor: "success.main",
          }}
        />
      </Snackbar>
    </Box>
  );
};
