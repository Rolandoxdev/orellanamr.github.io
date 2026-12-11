import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import "./i18n/i18n";
import theme from "./theme.js";
import "./scroll-reveal.css";
import "./hero-visual.css";
import "./landing-scroll.css";
import "./scroll-companions.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </StrictMode>
);
