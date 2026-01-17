import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import CheckCircleTwoToneIcon from "@mui/icons-material/CheckCircleTwoTone";
import RadioButtonUncheckedTwoToneIcon from "@mui/icons-material/RadioButtonUncheckedTwoTone";
import RadioButtonCheckedTwoToneIcon from "@mui/icons-material/RadioButtonCheckedTwoTone";
import CheckIcon from "@mui/icons-material/Check";
import Typography from "@mui/material/Typography";
import ChecklistRtlTwoToneIcon from "@mui/icons-material/ChecklistRtlTwoTone";
import { AgentEventType, type AuditSession } from "@repo/shared-types";

type AuditStepsProps = {
  auditSession: AuditSession;
};

export const AuditSteps = ({ auditSession }: AuditStepsProps) => {
  const sessionStarted = auditSession.agentUpdates.find(
    (update) => update.type === AgentEventType.SessionStarted
  );

  const documentParsed = auditSession.agentUpdates.find(
    (update) =>
      update.type === AgentEventType.Complete &&
      update.agent === "DocumentParser"
  );

  const documentReviewed = auditSession.agentUpdates.find(
    (update) =>
      update.type === AgentEventType.Complete &&
      update.agent === "StandardsAgent"
  );

  const auditStatuses = [
    {
      label: "Start a New Audit",
      status: sessionStarted ? "completed" : "pending",
      updatedAt: sessionStarted?.timestamp,
    },
    {
      label: "Document Analysis",
      status: documentParsed
        ? "completed"
        : sessionStarted && !documentParsed
        ? "in-progress"
        : "pending",
      updatedAt: documentParsed?.timestamp,
    },
    {
      label: "Document Review",
      status: documentReviewed
        ? "completed"
        : documentParsed && !documentReviewed
        ? "in-progress"
        : "pending",
      updatedAt: documentReviewed?.timestamp,
    },
    {
      label: "Final Report",
      status: "upcoming",
    },
  ];

  return (
    <Card>
      <CardHeader
        title={
          <Typography
            variant="body1"
            fontFamily='"DM Serif Display", serif'
            sx={{
              fontSize: "1.1rem",
            }}
          >
            Audit Status
          </Typography>
        }
        subheader={
          <Typography variant="subtitle2" color="text.secondary" fontSize={12}>
            Last updated:{" "}
            {auditSession.updatedAt
              ? new Date(auditSession.updatedAt).toLocaleString()
              : "N/A"}
          </Typography>
        }
        avatar={<ChecklistRtlTwoToneIcon />}
        sx={{ pb: 0 }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Timeline
          sx={{
            [`& .${timelineItemClasses.root}:before`]: {
              flex: 0,
              padding: 0,
            },
            marginBottom: 0,
          }}
        >
          {auditStatuses.map((step, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" sx={{ border: 0 }}>
                  {step.status === "completed" ? (
                    <CheckIcon color="success" />
                  ) : step.status === "in-progress" ? (
                    <RadioButtonCheckedTwoToneIcon color="secondary" />
                  ) : (
                    <RadioButtonUncheckedTwoToneIcon color="disabled" />
                  )}
                </TimelineDot>
                {index < auditStatuses.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent
                sx={{ py: "14px" }}
                color={
                  step.status === "completed"
                    ? "primary"
                    : step.status === "in-progress"
                    ? "secondary"
                    : "text.disabled"
                }
                fontWeight={step.status === "in-progress" ? 800 : 400}
              >
                <Typography
                  variant="body1"
                  component="span"
                  fontWeight={step.status === "in-progress" ? 800 : 400}
                >
                  {step.label}
                </Typography>
                {step.status === "completed" && step.updatedAt && (
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    fontSize={12}
                  >
                    {new Date(step.updatedAt).toLocaleString()}
                  </Typography>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  );
};
