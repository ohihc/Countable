import { Outlet } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import useMediaQuery from "@mui/material/useMediaQuery";
import Stack from "@mui/material/Stack";
import GitHubIcon from "@mui/icons-material/GitHub";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import { Link, useLocation } from "react-router";
import logo from "../../assets/countable-logo-light.svg";
import { Footer } from "./footer";
import { HistoryMenu } from "./history-menu";
import { useAnalytics, usePageTracking } from "../../hooks/useAnalytics";

export const Layout = () => {
  const location = useLocation();
  const showRecentHistory = useMediaQuery("(min-width:600px)");
  usePageTracking();
  const { trackEvent } = useAnalytics();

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
          <Grid
            container
            alignItems="center"
            spacing={2}
            justifyContent="space-between"
          >
            <Grid size="auto">
              <Link to="/" style={{ textDecoration: "none" }}>
                <img
                  style={{ display: "block", width: 150, padding: "24px 0" }}
                  src={logo}
                  className="logo"
                  alt="Countable"
                />
              </Link>
            </Grid>
            <Grid size="auto">
              <Stack direction="row" spacing={1.5} alignItems="center">
                <IconButton
                  color="primary"
                  href="https://github.com/ohihc/Countable"
                  target="_blank"
                  onClick={() => {
                    trackEvent("header_click_github_link");
                  }}
                >
                  <GitHubIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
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
