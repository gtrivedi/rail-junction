// Input checks used by both the forms (browser) and the API routes (server).
// The server always re-checks, because the browser can be bypassed.

import { QUOTAS } from "./constants";

export const isValidQuota = (value) => QUOTAS.some((quota) => quota.code === value);

export const normalizeStationCode = (value) => (value ?? "").trim().toUpperCase();

// Real codes are 1 to 6 letters or digits (NDLS, BCT, G, PUNE).
export const isValidStationCode = (value) => /^[A-Z0-9]{1,6}$/.test(value ?? "");

// Reserved train numbers are 4 or 5 digits (12951, 12002).
export const isValidTrainNumber = (value) => /^\d{4,5}$/.test(value ?? "");

export const isValidPnr = (value) => /^\d{10}$/.test(value ?? "");

// Accepts only real calendar dates written as YYYY-MM-DD.
export const isValidIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};
