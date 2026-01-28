import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Grid from "@mui/material/Grid";
import ChecklistRtlTwoToneIcon from "@mui/icons-material/ChecklistRtlTwoTone";
import Typography from "@mui/material/Typography";
import RadarTwoToneIcon from "@mui/icons-material/RadarTwoTone";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import LinearProgress from "@mui/material/LinearProgress";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";

import { useAuditSession } from "../../hooks/useAuditSession";
import { useFirebaseFunction } from "../../hooks/useFirebaseFunction";
import {
  AgentEventType,
  SessionStatus,
  type AuditStreamUpdate,
} from "@repo/shared-types";
import { AuditStatus } from "./components/audit-status";
import { AuditSteps } from "./components/audit-steps";
import { Stack } from "@mui/material";
import TextType from "../../components/texts/text-type";
import { AgentControl } from "./components/controls";

export const AuditDetailPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();

  const {
    session,
    updateSession,
    updateStatus,
    loadSessionFiles,
    markFilesAsHandled,
  } = useAuditSession(sessionId);
  const { callFunctionStream } = useFirebaseFunction();
  const [isAuditing, setIsAuditing] = useState(false);
  const [latestMessage, setLatestMessage] = useState<string>("");

  // const latestUpdate =
  //   (session?.agentUpdates &&
  //     session.agentUpdates.length > 0 &&
  //     session.agentUpdates[session.agentUpdates.length - 1]) ||
  //   null;

  const latestUpdateIndex = (session?.agentUpdates || []).findLastIndex(
    (update) => {
      return update.status === "processed";
    },
  );

  const latestUpdate =
    latestUpdateIndex >= 0 ? session?.agentUpdates[latestUpdateIndex] : null;

  useEffect(() => {
    if (session?.id) {
      startAudit();
    }
  }, [session?.id]);

  const startAudit = async () => {
    if (!session) return;

    const { id: sessionId, ...sessionDetails } = session;

    console.log(
      "[AuditDetailPage] Starting audit for session:",
      session.id,
      sessionDetails,
    );
    // Load only unhandled files
    const loadedFiles = await loadSessionFiles(session.id, false);

    // if (!loadedFiles || loadedFiles.length === 0) {
    //   console.warn("[Audit] Missing loaded files for session", {
    //     sessionId,
    //     loadedFiles,
    //   });
    //   return;
    // }

    console.log("[Audit] start audit:", { status: session.status });

    // Skip if session already has results (to save API costs)
    if (
      session &&
      (session.status === SessionStatus.Completed ||
        session.status === SessionStatus.Pending)
    ) {
      console.log("[Audit] Session already processed, using cached results");
      return;
    }

    // Detect interrupted session and auto-resume
    const isInterrupted =
      session &&
      (session.status === "uploading" || session.status === "streaming");
    if (isInterrupted) {
      console.log("[Audit] Detected interrupted session, auto-resuming...");
    }

    setIsAuditing(true);
    console.log("[Audit] Starting audit for session:", sessionId);
    console.log(
      "[Audit] Files to process:",
      (loadedFiles || []).map((f) => f.name),
    );

    // Update status to uploading
    await updateStatus(sessionId, SessionStatus.Uploading);

    try {
      // Convert files to base64 for transmission
      let filesData: Array<{
        content: string;
        mimeType: string;
        filename: string;
      }> = [];
      if (loadedFiles && loadedFiles.length > 0) {
        const filePromises = loadedFiles.map(async (file) => {
          const buffer = await file.arrayBuffer();
          const base64 = btoa(
            new Uint8Array(buffer).reduce(
              (data, byte) => data + String.fromCharCode(byte),
              "",
            ),
          );
          return {
            content: base64,
            mimeType: file.type,
            filename: file.name,
          };
        });
        filesData = await Promise.all(filePromises);

        // Mark files as handled so we don't re-upload them on resume
        await markFilesAsHandled(
          session.id,
          filesData.map((f) => f.filename),
        );
      }

      // Update status to streaming
      await updateStatus(sessionId, SessionStatus.Streaming);

      const agentUpdates = [...(session?.agentUpdates || [])];

      // Call streaming audit function
      await callFunctionStream<AuditStreamUpdate>("auditMock", {
        data: {
          sessionId,
          files: filesData,
          // uploadType,
          interactionId: latestUpdate?.interactionId,
          nextInteractionGoal: latestUpdate?.data?.nextInteractionGoal,
        },
        onChunk: async (update) => {
          console.log("[Audit] Stream update:", update);
          agentUpdates.push(update);
          await updateSession(sessionId, {
            agentUpdates,
          });
          setLatestMessage(update.data.message || "");

          // switch (update.type) {
          //   case AgentEventType.SessionStarted:
          //     if (update.data?.interactionId) {
          //       console.log(
          //         "[Audit] Session started with interactionId:",
          //         update.data.interactionId
          //       );

          //       await updateSession(sessionId, {
          //         interactionId: update.data.interactionId,
          //         status: SessionStatus.Streaming,
          //         updatedAt: new Date(),
          //       });
          //     }
          //     break;

          //   case AgentEventType.Complete:
          //     await updateSession(sessionId, {
          //       updatedAt: new Date(),
          //       metadata: {
          //         ...session?.metadata,
          //         parsedData: update.data,
          //       },
          //       totalItems: update.data.metadata?.itemCount || 0,
          //     });
          //     console.log("[Audit] Results saved to IndexedDB");
          //     break;

          //   case AgentEventType.SessionPending:
          //     await updateSession(sessionId, {
          //       status: SessionStatus.Pending,
          //     });
          //     break;

          //   case AgentEventType.Error:
          //     await updateSession(sessionId, {
          //       status: SessionStatus.Error,
          //       error: update.message,
          //     });
          //     break;
          // }
          // console.log(`[${update.type}] ${update.agent}:`, update.message);
          // if (update.data) {
          //   console.log("[Audit] Data:", update.data);
          // }

          // // Handle session initialization (Slice 01)
          // if (
          //   update.type === AgentEventType.SessionStarted &&
          //   update.data?.interactionId
          // ) {
          //   console.log(
          //     "[Audit] Session started with interactionId:",
          //     update.data.interactionId
          //   );
          //   if (updateSession) {
          //     await updateSession(sessionId, {
          //       interactionId: update.data.interactionId,
          //     });
          //   }
          // }

          // // Store final result data if it's the parsing complete event
          // if (update.type === AgentEventType.Complete && update.data) {
          //   finalResult = update;
          // }
        },
        onComplete: async () => {
          console.log("[Audit] Streaming completed");
          await updateSession(sessionId, {
            status: SessionStatus.Pending,
          });
          setIsAuditing(false);
        },
        onError: async (error) => {
          console.error("[Audit] Error:", error);

          // Update session with error status
          if (updateSession) {
            await updateSession(sessionId, {
              status: SessionStatus.Error,
              error: error.message,
            });
          }

          setIsAuditing(false);
        },
      });
    } catch (error) {
      console.error("[Audit] Failed to start audit:", error);

      // Update session with error status
      if (updateSession) {
        await updateSession(sessionId, {
          status: SessionStatus.Error,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }

      setIsAuditing(false);
    }
  };

  useEffect(() => {
    if (session?.status && session.status === SessionStatus.Proceed) {
      startAudit();
    }
  }, [session?.status]);

  if (!session) {
    return (
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          my: 4,
          mx: 6,
        }}
      >
        <Skeleton animation="wave" />
        <Skeleton animation="wave" />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        p: 3,
        maxWidth: "100vw",
      }}
    >
      <Grid
        container
        direction="row"
        sx={{
          flex: 1,
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
        marginBottom={3}
      >
        <AuditStatus auditSession={session} metadata={session.metadata} />
        <Button
          variant="outlined"
          size="small"
          startIcon={<RadarTwoToneIcon />}
        >
          Audit Log
        </Button>
      </Grid>
      <Divider sx={{ mb: 3, borderColor: "#e9e9e9" }} />
      <Grid container direction="row" spacing={3}>
        <Grid size="grow">
          {isAuditing && (
            <Card>
              <CardContent>
                <TextType
                  text={["Working on it", "Still processing"]}
                  typingSpeed={50}
                  pauseDuration={1500}
                  showCursor
                  cursorCharacter="_"
                  deletingSpeed={20}
                  cursorBlinkDuration={0.5}
                  style={{ fontSize: "1.5rem" }}
                />
                <br />
                <br />
                {[...session.agentUpdates]
                  .slice(latestUpdateIndex)
                  .map((agentUpdate, index) => (
                    <div
                      key={index}
                      style={{
                        marginBottom: 3,
                        borderBottom: "1px solid #eee",
                        paddingBottom: 3,
                        display: "flex",
                      }}
                    >
                      <Typography
                        variant="h5"
                        fontFamily={"DM Serif Display, serif"}
                        fontWeight={500}
                        fontSize={18}
                        sx={{
                          transition: "all .3s ease-in-out",
                          opacity:
                            index === session.agentUpdates.length - 1 ? 1 : 0.3,
                        }}
                      >
                        {agentUpdate.data.message}
                      </Typography>
                    </div>
                  ))}
              </CardContent>
            </Card>
          )}
          {!isAuditing && latestUpdate && (
            <AgentControl
              onProceed={async () => {
                await updateStatus(session.id, SessionStatus.Proceed);
              }}
              sessionId={session.id}
              agentUpdate={latestUpdate}
            />
          )}
        </Grid>
        <Grid size="auto">
          <AuditSteps auditSession={session} />
        </Grid>
      </Grid>
    </Box>
  );
};
