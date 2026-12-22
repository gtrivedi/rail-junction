"use client";

import { useCallback, useState } from "react";
import { apiFetch } from "@/lib/human-client";

// Answers already fetched in this browser tab, by train, route, date, class and quota.
// Each one costs a request from the monthly allowance, so never ask twice.
// A failed answer is kept only so it can be shown; hovering again tries once more.
const answers = new Map();
const pending = new Set();

// Loads the itemised fare for one class when `load` is called (on hover).
export const useFareBreakup = ({ trainNumber, from, to, date, classCode, quota }) => {
  const key = [trainNumber, from, to, date, classCode, quota].join("|");
  const [, refresh] = useState(0);

  const load = useCallback(async () => {
    const known = answers.get(key);
    if (pending.has(key) || (known && !known.error)) return;

    pending.add(key);
    refresh((count) => count + 1);

    try {
      const query = new URLSearchParams({
        train: trainNumber,
        from,
        to,
        date,
        class: classCode,
        quota,
      });
      const response = await fetch(`/api/fare-breakup?${query}`, { cache: "no-store" });
      const body = await response.json().catch(() => null);

      answers.set(
        key,
        response.ok && body?.data
          ? { data: body.data }
          : { error: body?.error ?? "Could not load the fare breakup." },
      );
    } catch {
      answers.set(key, { error: "Network problem. Hover again to retry." });
    } finally {
      pending.delete(key);
      refresh((count) => count + 1);
    }
  }, [key, trainNumber, from, to, date, classCode, quota]);

  const answer = answers.get(key);
  return {
    load,
    loading: pending.has(key),
    data: answer?.data ?? null,
    error: answer?.error ?? "",
  };
};
