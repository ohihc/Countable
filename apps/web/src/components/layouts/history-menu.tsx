import ListSubheader from "@mui/material/ListSubheader";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";

export const HistoryMenu = () => {
  return (
    <List
      sx={{
        width: "100%",
        maxWidth: 300,
        borderRight: `1px solid theme.palette.divider`,
        maxHeight: "73vh",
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
          History Items
        </ListSubheader>
      }
    >
      {Array.from({ length: 40 }).map((_, index) => (
        <ListItemButton key={index} selected={index === 0}>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary={`Inbox Item ${index + 1}`} />
        </ListItemButton>
      ))}
    </List>
  );
};
