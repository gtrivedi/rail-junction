"use client";

import { useCallback, useRef, useState } from "react";
import { apiFetch } from "@/lib/human-client";

// Calls one of our /api routes and keeps track of loading / error / result.
// If you start a new search while an old one is still running, the old one is cancelled.
export const useLookup = () => {
  const [state, setState] = useState({ loading: false, error: "", result: null });
  const controllerRef = useRef(null);

  const run = useCallback(async (url) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState({ loading: true, error: "", result: null });

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        cache: "no-store",
      });
      const body = await response.json().catch(() => null);

      if (!response.ok) {
        setState({
          loading: false,
          error: body?.error ?? "Something went wrong. Please try again.",
          result: null,
        });
        return;
      }
      setState({ loading: false, error: "", result: body });
    } catch (error) {
      if (error?.name === "AbortError") return;
      setState({
        loading: false,
        error: "Network problem. Check your connection and try again.",
        result: null,
      });
    }
  }, []);

  return { ...state, run };
};
