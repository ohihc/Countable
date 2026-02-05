import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import RadioButtonUncheckedTwoToneIcon from "@mui/icons-material/RadioButtonUncheckedTwoTone";
import RadioButtonCheckedTwoToneIcon from "@mui/icons-material/RadioButtonCheckedTwoTone";
import CheckIcon from "@mui/icons-material/Check";
import Typography from "@mui/material/Typography";
import ChecklistRtlTwoToneIcon from "@mui/icons-material/ChecklistRtlTwoTone";
import { type AuditSession, type AuditStreamUpdate } from "@repo/shared-types";

type AuditStepsProps = {
  auditSession: AuditSession;
};

const getAuditSteps = (auditSession: AuditSession) => {
  const latestUpdate: AuditStreamUpdate | null =
    (auditSession?.agentUpdates &&
      auditSession.agentUpdates.length > 0 &&
      auditSession.agentUpdates[auditSession.agentUpdates.length - 1]) ||
    null;

  return latestUpdate && latestUpdate.data.progress?.steps
    ? latestUpdate.data.progress.steps
    : [];
};

export const AuditSteps = ({ auditSession }: AuditStepsProps) => {
  const auditSteps = getAuditSteps(auditSession);

  return auditSteps.length > 0 ? (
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
            Audit Steps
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
          {auditSteps.map((step, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot variant="outlined" sx={{ border: 0 }}>
                  {step.status === "completed" ? (
                    <CheckIcon color="success" />
                  ) : step.status === "current" ? (
                    <RadioButtonCheckedTwoToneIcon color="secondary" />
                  ) : (
                    <RadioButtonUncheckedTwoToneIcon color="disabled" />
                  )}
                </TimelineDot>
                {index < auditSteps.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent
                sx={{ py: "14px" }}
                color={
                  step.status === "completed"
                    ? "primary"
                    : step.status === "current"
                      ? "secondary"
                      : "text.disabled"
                }
                fontWeight={step.status === "current" ? 800 : 400}
              >
                <Typography
                  variant="body1"
                  component="span"
                  fontWeight={step.status === "current" ? 800 : 400}
                >
                  {step.label}
                </Typography>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  ) : (
    <></>
  );
};

export const AuditStepsHorizontal = ({ auditSession }: AuditStepsProps) => {
  const auditSteps = getAuditSteps(auditSession);

  return auditSteps.length > 0 ? (
    <Box sx={{ mb: 2 }}>
      <Stepper alternativeLabel>
        {auditSteps.map((step, index) => (
          <Step
            key={`${step.label}-${index}`}
            active={step.status === "current"}
          >
            <StepLabel
              slotProps={{
                label: {
                  sx: {
                    wordBreak: "break-word",
                    hyphens: "manual",
                    fontSize: 13,
                    color:
                      step.status === "completed"
                        ? "primary"
                        : step.status === "current"
                          ? "secondary"
                          : "text.disabled",
                  },
                },
              }}
              slots={{
                stepIcon: () =>
                  step.status === "completed" ? (
                    <CheckIcon fontSize="small" color="success" />
                  ) : step.status === "current" ? (
                    <RadioButtonCheckedTwoToneIcon
                      fontSize="small"
                      color="secondary"
                    />
                  ) : (
                    <RadioButtonUncheckedTwoToneIcon
                      fontSize="small"
                      color="disabled"
                    />
                  ),
              }}
            >
              {step.label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  ) : (
    <></>
  );
};
