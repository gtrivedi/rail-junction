"use client";

import { useAppContext } from "./app-context";

// Returns today's date (IST) from AppContext in the browser, and "" during SSR.
export const useToday = () => useAppContext()?.today ?? "";
