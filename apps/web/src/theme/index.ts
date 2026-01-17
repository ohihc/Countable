import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#1a1a19ff",
      light: "#EBF2FF",
      dark: "#4a4a48ff",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#0057ff",
    },
    error: {
      main: "#FF385C",
    },
    background: {
      default: "#f8f8f8",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#212121",
      secondary: "#6B7280",
    },
    divider: "#F0F0F0",
    // action: {
    //   active: "#4992EA",
    // },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "3.5rem",
      color: "#212121",
    },
    h2: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "2.5rem",
    },
    h3: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      fontSize: "1.75rem",
    },
    h4: {
      fontSize: "1.3rem",
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },
    body2: {
      color: "#2a2a29ff",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12, // Modern, slightly rounded like Airbnb cards
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "6px",
          // padding: "10px 24px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(26, 26, 25, 0.2)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0 12px 12px rgba(0,0,0,0.04)", // Very soft shadow
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          // padding: "24px",
          borderRadius: 8,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          color: "#212121",
          boxShadow: "none",
          borderBottom: "1px solid #F0F0F0",
        },
      },
    },
  },
});
