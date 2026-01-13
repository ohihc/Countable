import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

import logo from "../../assets/countable-logo-light.svg";
import { Footer } from "./footer";
import { Stack } from "@mui/material";
import { HistoryMenu } from "./history-menu";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Container maxWidth="xl">
          <a href="/">
            <img
              style={{ display: "block", width: 150, padding: "24px 0" }}
              src={logo}
              className="logo"
              alt="Countable"
            />
          </a>
        </Container>
      </AppBar>
      <Box sx={{ flex: 1, display: "flex", mt: 10 }}>
        <Stack direction="row" sx={{ flex: 1, height: "100%" }}>
          <HistoryMenu />
          <Box sx={{ display: "flex", flex: 1, maxHeight: "100%" }}>
            {children}
          </Box>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
