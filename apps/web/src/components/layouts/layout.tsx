import { Outlet } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { Stack } from "@mui/material";
import { Link } from "react-router";
import logo from "../../assets/countable-logo-light.svg";
import { Footer } from "./footer";
import { HistoryMenu } from "./history-menu";

export const Layout = () => {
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
        <Container maxWidth={false}>
         <Link to="/" style={{ textDecoration: "none" }}>
            <img
              style={{ display: "block", width: 150, padding: "24px 0" }}
              src={logo}
              className="logo"
              alt="Countable"
            />
          </Link>
        </Container>
      </AppBar>
      <Box sx={{ flex: 1, display: "flex", mt: 10 }}>
        <Stack direction="row" sx={{ flex: 1, height: "100%" }}>
          <HistoryMenu />
          <Box sx={{ display: "flex", flex: 1, maxHeight: "100%" }}>
            <Outlet />
          </Box>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
