import { Link, useParams } from "react-router-dom";
import ListSubheader from "@mui/material/ListSubheader";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import DescriptionIcon from "@mui/icons-material/Description";
import { useAuditSession } from "../../hooks/useAuditSession";

export const HistoryMenu = () => {
  const { recentSessions, isLoading } = useAuditSession();
  const { sessionId: activeSessionId } = useParams();

  const shouldShowMenu =
    !isLoading && recentSessions && recentSessions.length > 0;

  if (!shouldShowMenu) {
    return null;
  }

  return (
    <List
      sx={{
        width: "100%",
        maxWidth: 280,
        borderRightWidth: 1,
        borderRightStyle: "solid",
        borderColor: "divider",
        height: "calc(100vh - 266px)",
        overflowY: "auto",
      }}
      component="nav"
      aria-labelledby="history-menu"
      subheader={
        <ListSubheader
          component="div"
          id="history-menu"
          sx={{ bgcolor: "background.default" }}
        >
          Recent Audits
        </ListSubheader>
      }
    >
      {recentSessions &&
        recentSessions.length > 0 &&
        recentSessions.map((session) => (
          <ListItemButton
            key={session.id}
            component={Link}
            to={`/audits/${session.id}`}
            selected={session.id === activeSessionId}
          >
            <ListItemIcon>
              <DescriptionIcon />
            </ListItemIcon>
            <ListItemText
              primary={
                session.metadata?.propertyAddress ||
                `Audit ${session.id.slice(0, 8)}`
              }
              secondary={
                <>
                  <Typography
                    component="span"
                    variant="caption"
                    display="block"
                  >
                    {session.createdAt.toLocaleDateString()} •{" "}
                    {session.files.length} file(s)
                  </Typography>
                  <Typography
                    component="span"
                    variant="caption"
                    color="text.secondary"
                  >
                    {session.status}
                  </Typography>
                </>
              }
            />
          </ListItemButton>
        ))}
    </List>
  );
};
