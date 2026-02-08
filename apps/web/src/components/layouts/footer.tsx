import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto",
        bgcolor: "primary.main",
        borderRadius: "12px 12px 0 0",
        zIndex: (theme) => theme.zIndex.drawer - 1,
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <Stack direction="column" spacing={2}>
            <Typography variant="h3" fontSize={22} color="primary.contrastText">
              Empowering leaseholders with <br /> AI-powered cost transparency.
            </Typography>
            <Typography
              variant="body1"
              fontSize={13}
              color="primary.contrastText"
            >
              © {new Date().getFullYear()} Countable. All rights reserved.
              <br />
              For informational purposes only. Not legal advice.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              This demo collects anonymous usage analytics for product
              improvement.
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};
