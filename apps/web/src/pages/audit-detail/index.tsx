import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import { useAuditSession } from "../../hooks/useAuditSession";
import { useFirebaseFunction } from "../../hooks/useFirebaseFunction";
import {
  AgentEventType,
  SessionStatus,
  type AuditSession,
  type AuditStreamUpdate,
} from "@repo/shared-types";

export const AuditDetailPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();

  const { session, updateSession, updateStatus, loadSessionFiles } =
    useAuditSession(sessionId);
  const { callFunctionStream } = useFirebaseFunction();
  const [isAuditing, setIsAuditing] = useState(false);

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
      sessionDetails
    );
    const loadedFiles = await loadSessionFiles(session.id);

    if (!loadedFiles || loadedFiles.length === 0) {
      console.warn("[Audit] Missing loaded files for session", {
        sessionId,
        loadedFiles,
      });
      return;
    }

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
      loadedFiles.map((f) => f.name)
    );

    // Update status to uploading
    if (updateStatus) {
      await updateStatus(sessionId, SessionStatus.Uploading);
    }

    try {
      // Convert files to base64 for transmission
      const filePromises = loadedFiles.map(async (file) => {
        const buffer = await file.arrayBuffer();
        const base64 = btoa(
          new Uint8Array(buffer).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ""
          )
        );
        return {
          content: base64,
          mimeType: file.type,
          filename: file.name,
        };
      });

      const filesData = await Promise.all(filePromises);

      // Update status to streaming
      if (updateStatus) {
        await updateStatus(sessionId, SessionStatus.Streaming);
      }

      // Slice 01: Multi-agent Handshake
      // Determine if this is a new session or resumption
      const uploadType = session?.interactionId ? "resume" : "initial";
      const interactionId = session?.interactionId;

      const agentUpdates = [...(session?.agentUpdates || [])];

      // Call streaming audit function
      await callFunctionStream<AuditStreamUpdate>("audit", {
        data: {
          sessionId,
          files: filesData,
          uploadType,
          interactionId,
        },
        onChunk: async (update) => {
          console.log("[Audit] Stream update:", update);
          agentUpdates.push(update);

          switch (update.type) {
            case AgentEventType.SessionStarted:
              if (update.data?.interactionId) {
                console.log(
                  "[Audit] Session started with interactionId:",
                  update.data.interactionId
                );

                await updateSession(sessionId, {
                  interactionId: update.data.interactionId,
                  status: SessionStatus.Streaming,
                  updatedAt: new Date(),
                });
              }
              break;

            case AgentEventType.Complete:
              await updateSession(sessionId, {
                updatedAt: new Date(),
                metadata: {
                  ...session?.metadata,
                  parsedData: update.data,
                },
                totalItems: update.data.metadata?.itemCount || 0,
              });
              console.log("[Audit] Results saved to IndexedDB");
              break;

            case AgentEventType.SessionPending:
              await updateSession(sessionId, {
                status: SessionStatus.Pending,
              });
              break;

            case AgentEventType.Error:
              await updateSession(sessionId, {
                status: SessionStatus.Error,
                error: update.message,
              });
              break;
          }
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
          setIsAuditing(false);
          await updateSession(sessionId, {
            agentUpdates,
          });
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
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        my: 4,
        mx: 6,
      }}
    >
      <Typography variant="h3" gutterBottom>
        Audit Session
      </Typography>

      {isAuditing && (
        <Typography variant="body1" color="primary" gutterBottom>
          ⏳ Running audit... Check console for streaming updates
        </Typography>
      )}

      {session?.status === "uploading" && !isAuditing && (
        <Typography variant="body1" color="warning.main" gutterBottom>
          ⚠️ Loading files to resume interrupted audit...
        </Typography>
      )}

      {session?.status === "streaming" && !isAuditing && (
        <Typography variant="body1" color="warning.main" gutterBottom>
          ⚠️ Resuming interrupted audit...
        </Typography>
      )}

      {session?.status === "completed" && session.metadata?.parsedData && (
        <Typography variant="body1" color="success.main" gutterBottom>
          ✅ Audit completed! Found {session.totalItems} line items (Cached
          result - no API cost)
        </Typography>
      )}

      {session?.status === "error" && (
        <Typography variant="body1" color="error" gutterBottom>
          ❌ Audit failed: {session.error}
        </Typography>
      )}

      <Card>
        <pre style={{ wordBreak: "break-all", textWrap: "wrap" }}>
          {JSON.stringify(session, null, 2)}
        </pre>
      </Card>
    </Box>
  );
};
