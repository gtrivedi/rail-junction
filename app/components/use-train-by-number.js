"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/human-client";
import { getKnownTrain } from "@/lib/trains";

// Answers already fetched in this browser tab (a train, or null when not found).
// Each lookup uses one request from the monthly allowance, so never ask twice.
const answers = new Map();

const WAIT_MS = 500;

// The built-in train list is older than the timetable, so a newer train (for example
// 14118) can be missing. When a complete 5 digit number is not in the list, ask RailCore
// for just that train, after a short pause. Typing partial numbers costs nothing.
export const useTrainByNumber = (text) => {
  const typed = String(text ?? "").trim();
  const number = /^\d{5}$/.test(typed) && !getKnownTrain(typed) ? typed : "";

  const [, setAnswerCount] = useState(0);

  useEffect(() => {
    if (!number || answers.has(number)) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      let train = null;
      try {
        const response = await fetch(`/api/trains?${new URLSearchParams({ q: number })}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const body = await response.json().catch(() => null);
        train = body?.data?.find((item) => item?.number === number) ?? null;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
      answers.set(number, train);
      setAnswerCount((count) => count + 1);
    }, WAIT_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [number]);

  return {
    number,
    loading: Boolean(number) && !answers.has(number),
    train: number ? (answers.get(number) ?? null) : null,
  };
};
