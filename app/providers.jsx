"use client";

import { useEffect } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ensureHumanVerified } from "@/lib/human-client";
import { AppProvider } from "./components/app-context";
import theme from "./theme";

// Sets up Material UI: server-side style collection, the theme, base styles, and app context.
export default function Providers({ children }) {
  // Quietly complete the invisible human check on page load so API searches feel instant.
  useEffect(() => {
    ensureHumanVerified();
  }, []);

  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppProvider>{children}</AppProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
