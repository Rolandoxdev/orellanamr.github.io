import { createTheme } from "@mui/material/styles";
import { grey, teal } from "@mui/material/colors";
import "@fontsource/poppins";
import "@fontsource/geist-pixel";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0F4C5C",
    },
    secondary: {
      main: "#43C59E",
    },
    background: {
      default: "#F9F9F9",
      paper: "#FFFFFF",
    },
    text: {
      primary: grey[800],
      secondary: grey[600],
    },
  },
  typography: {
    fontFamily: "Poppins, Arial, sans-serif",
    // Secondary display face: pixel/mono identity for short labels,
    // section headings and numeric counters only. Long-form copy stays Poppins.
    // Geist Pixel is grid-designed: no extra letter-spacing so glyphs keep
    // their pixel rhythm (the hero label sets its own spacing explicitly).
    pixelFont: {
      fontFamily: "'Geist Pixel', 'Poppins', monospace",
      fontWeight: 400,
    },
    h1: {
      fontSize: "66pt",
      fontWeight: "Black",
      color: "#0F4C5C",
    },
    h2: {
      fontSize: "60pt",
      fontWeight: 600,
      color: "#0F4C5C",
    },
    h3: {
      fontSize: "18pt",
      fontWeight: "Medium",
      color: "#0F4C5C",
    },
    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      color: "grey[800]",
    },
    button: {
      fontSize: "1rem",
      fontWeight: 500,
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          padding: "10px 20px",
          boxShadow: "none",
        },
        contained: {
          backgroundColor: "#0F4C5C",
          color: "#FFFFFF",
          "&:hover": {
            backgroundColor: teal[700],
          },
        },
        outlined: {
          borderColor: "#43C59E",
          color: "#43C59E",
          "&:hover": {
            borderColor: teal[700],
            backgroundColor: "rgba(67, 197, 158, 0.1)",
          },
        },
      },
    },
  },
});

export default theme;
