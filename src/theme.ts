// src/theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#006874", // Teal-like pool color
    },
    secondary: {
      main: "#4CAF50", // Accent green
    },
    error: {
      main: "#B3261E", // MD3 error red
    },
    background: {
      default: "#FDFBFF", // Neutral MD3 background
    },
  },
  shape: {
    borderRadius: 16, // Rounded corners like MD3
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 500,
    },
    body1: {
      fontSize: "1rem",
    },
  },
});

export default theme;
