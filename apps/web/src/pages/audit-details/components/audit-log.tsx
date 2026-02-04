import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import VerifiedIcon from "@mui/icons-material/Verified";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import { useAuditSession } from "../../../hooks/useAuditSession";

type AuditLogProps = {
  sessionId: string;
  open?: boolean;
  onClose?: () => void;
};

const AgentType = {
  AuditAgent: "Audit Agent",
  ToolCallingAgent: "Interaction Agent",
  OrchestratorAgent: "Orchestrator Agent",
};

const AgentAction = {
  Invoke: "Invoke",
  Complete: "Complete",
  AutoContinue: "Auto Continue",
};

export const AuditLog = ({
  sessionId,
  open = false,
  onClose,
}: AuditLogProps) => {
  const { session } = useAuditSession(sessionId);

  const agentEvents = (session?.agentUpdates || [])
    .reduce((events: any[], update: any) => {
      if (
        update.data.arguments ||
        update.data.agentResult ||
        update.data.action
      ) {
        events.push({
          ...update,
          AgentAction: update.data.arguments
            ? AgentAction.Invoke
            : update.data.action === "auto_continue"
              ? AgentAction.AutoContinue
              : AgentAction.Complete,
          AgentType: update.data.arguments
            ? AgentType.ToolCallingAgent
            : update.data.action
              ? AgentType.OrchestratorAgent
              : AgentType.AuditAgent,
        });
      }
      return events;
    }, [])
    .reverse();

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ pt: 11.5, pb: 2, width: 390, maxWidth: "100vw" }}>
        <Grid container spacing={2} alignItems="center" sx={{ mx: 2 }}>
          <Grid size="grow">
            <Typography variant="h4" fontFamily="DM Serif Display, serif">
              Audit Log
            </Typography>
          </Grid>
          <Grid size="auto">
            <IconButton aria-label="close" onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Timeline
          sx={{
            [`& .${timelineItemClasses.root}:before`]: {
              flex: 0,
              padding: 0,
            },
          }}
        >
          {agentEvents.map((event, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot />
                {index < agentEvents.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                  <Typography
                    variant="body2"
                    fontFamily="DM Serif Display, serif"
                    fontSize={14}
                  >
                    {event.AgentType}
                  </Typography>
                  <Chip
                    size="small"
                    icon={
                      event.AgentAction === AgentAction.Invoke ? (
                        <AutoGraphIcon />
                      ) : event.AgentAction === AgentAction.Complete ? (
                        <VerifiedIcon />
                      ) : (
                        <AutoFixHighIcon />
                      )
                    }
                    color={
                      event.AgentAction === AgentAction.Invoke
                        ? "primary"
                        : event.AgentAction === AgentAction.Complete
                          ? "success"
                          : "secondary"
                    }
                    label={event.AgentAction}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {new Date(event.datetime).toLocaleString()}
                </Typography>

                <Typography variant="body2" color="#333">
                  {event.data.message}
                </Typography>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Box>
    </Drawer>
  );
};
