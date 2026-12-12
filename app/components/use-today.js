"use client";

import { useSyncExternalStore } from "react";
import { todayIso } from "@/lib/dates";

// Today's date never "changes" while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {};

// Returns today's date (IST) in the browser, and "" while the server renders.
// This keeps the server HTML and the browser in agreement (no hydration mismatch).
export const useToday = () =>
  useSyncExternalStore(subscribe, todayIso, () => "");
