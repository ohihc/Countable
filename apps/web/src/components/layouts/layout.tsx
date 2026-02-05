import { Outlet } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Stack } from "@mui/material";
import { Link, useLocation } from "react-router";
import logo from "../../assets/countable-logo-light.svg";
import { Footer } from "./footer";
import { HistoryMenu } from "./history-menu";
import { usePageTracking } from "../../hooks/useAnalytics";

export const Layout = () => {
  const location = useLocation();
  const showRecentHistory = useMediaQuery("(min-width:600px)");
  usePageTracking();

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
      <Box
        sx={{
          flex: 1,
          display: "flex",
          mt: 10,
          justifyContent: "center",
          mx: "auto",
          width: "100%",
        }}
        maxWidth="xl"
      >
        <Stack direction="row" sx={{ flex: 1 }}>
          {location.pathname === "/" && showRecentHistory && <HistoryMenu />}
          <Box sx={{ display: "flex", flex: 1 }}>
            <Outlet />
          </Box>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};
