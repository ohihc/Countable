import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

import logo from "../../assets/countable-logo-light.svg";
import { Footer } from "./footer";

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
        position="static"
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
      <Box sx={{ padding: 4, flex: 1 }}>{children}</Box>
      <Footer />
    </Box>
  );
};
