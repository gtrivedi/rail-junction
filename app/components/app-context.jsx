"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { API_ROUTES, APP_CONFIG, buildApiUrl } from "@/lib/config";
import { todayIso } from "@/lib/dates";

// Today's date never "changes" while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {};

const AppContext = createContext(null);

// Shared app-level context: provides today's IST date (hydration-safe), default config,
// and API URL helpers once at the root so cards do not duplicate store subscriptions or config.
export function AppProvider({ children }) {
  const today = useSyncExternalStore(subscribe, todayIso, () => "");

  const value = useMemo(
    () => ({
      today,
      config: APP_CONFIG,
      apiRoutes: API_ROUTES,
      buildApiUrl,
    }),
    [today],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (ctx) return ctx;
  return {
    today: "",
    config: APP_CONFIG,
    apiRoutes: API_ROUTES,
    buildApiUrl,
  };
};
