export const formatDuration = (minutes) =>
  `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;

// Shows "(+1 day)" when a time falls on the next day (or later).
export const formatDayOffset = (dayOffset) =>
  dayOffset > 0 ? ` (+${dayOffset} ${dayOffset === 1 ? "day" : "days"})` : "";

// What the class codes on the seat chips mean, in plain words.
const CLASS_NAMES = {
  "1A": "First AC",
  EA: "Anubhuti AC",
  "2A": "Second AC",
  "3A": "Third AC",
  "3E": "Third AC Economy",
  SL: "Sleeper",
  CC: "AC Chair Car",
  EC: "Executive Chair Car",
  "2S": "Second Sitting",
  FC: "First Class",
};

// "3A" -> "Third AC". Unknown codes are shown as they are.
export const getClassName = (classCode) => CLASS_NAMES[classCode] ?? classCode;

// 1235 -> "₹1,235", 1234.5 -> "₹1,234.50". Empty when the amount is unknown.
export const formatRupees = (amount) => {
  if (!Number.isFinite(amount)) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Delay in minutes -> { text, tone }, e.g. 84 -> "1h 24m late", 0 -> "On time", -5 -> "5m early".
// Returns null when the delay is unknown.
export const describeDelay = (minutes) => {
  if (!Number.isFinite(minutes)) return null;
  if (minutes === 0) return { text: "On time", tone: "green" };

  const size = Math.abs(minutes);
  const hours = Math.floor(size / 60);
  const rest = size % 60;
  const amount = hours > 0 ? `${hours}h ${String(rest).padStart(2, "0")}m` : `${rest}m`;

  return minutes > 0
    ? { text: `${amount} late`, tone: minutes >= 60 ? "red" : "orange" }
    : { text: `${amount} early`, tone: "green" };
};

// Picks a colour for a status text such as "AVL 23", "RAC 4", "WL 12", "CNF".
export const toneFromLabel = (label) => {
  const text = (label ?? "").toUpperCase();
  if (
    text.startsWith("AVL") ||
    text.startsWith("AVAILABLE") ||
    text.startsWith("CNF")
  ) {
    return "green";
  }
  if (text.startsWith("RAC")) return "amber";
  if (text.startsWith("WL") || text.startsWith("WAIT")) return "orange";
  if (
    text.startsWith("NOT") ||
    text.startsWith("N/A") ||
    text.startsWith("REGRET") ||
    text.startsWith("CANCEL")
  ) {
    return "red";
  }
  return "slate";
};

// "2026-12-02T08:41:53Z" -> "35m ago", "3h ago" or "2d ago". Empty when the time is unknown.
export const formatTimeAgo = (isoTime, now = Date.now()) => {
  const then = Date.parse(isoTime);
  if (!Number.isFinite(then)) return "";

  const minutes = Math.max(0, Math.round((now - then) / 60_000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
};

// Typical berth capacity factor per class: higher-capacity coaches clear waitlists faster.
const CLASS_WL_STEP = {
  "1A": 10,
  EA: 9,
  FC: 9,
  EC: 8,
  "2A": 5,
  "3A": 2.4,
  "3E": 2.4,
  CC: 2.6,
  SL: 1.6,
  "2S": 1.8,
};

// Typical average confirmation rate (%) for waitlisted tickets in each class.
const CLASS_WL_AVG = {
  "1A": 42,
  EA: 45,
  FC: 45,
  EC: 50,
  "2A": 58,
  "3A": 68,
  "3E": 66,
  CC: 65,
  SL: 72,
  "2S": 70,
};

// Estimates seat confirmation probability from the live status label, raw detail text and class.
// Returns { percent, tone, summary, averageNote } where tone is green, amber, orange, red or slate.
export const estimateConfirmation = (item) => {
  const label = (item?.label ?? "").toUpperCase();
  const detail = (item?.detail ?? "").toUpperCase();
  const classCode = item?.classCode ?? "";
  const className = getClassName(classCode);
  const count = Number(label.match(/(\d+)/)?.[1]);

  if (label.startsWith("AVL") || label.startsWith("AVAILABLE") || label.startsWith("CNF")) {
    return {
      percent: 100,
      tone: "green",
      summary: "Confirmed seat available",
      averageNote: `Avg. 100% confirmation for open ${className} seats.`,
    };
  }

  if (label.startsWith("RAC")) {
    const pos = Number.isFinite(count) && count > 0 ? count : 1;
    const step = (CLASS_WL_STEP[classCode] ?? 3) * 0.45;
    const percent = Math.max(60, Math.min(95, Math.round(95 - (pos - 1) * step)));
    return {
      percent,
      tone: percent >= 80 ? "green" : "amber",
      summary: "High chance of full berth",
      averageNote: `Avg. ~85% of RAC tickets in ${className} confirm before charting.`,
    };
  }

  if (label.startsWith("WL") || label.startsWith("WAIT")) {
    const pos = Number.isFinite(count) && count > 0 ? count : 10;
    const step = CLASS_WL_STEP[classCode] ?? 3;
    const isRemote = /RLWL|PQWL|TQWL|CKWL/.test(detail);
    const queueLabel = detail.match(/(GNWL|RLWL|PQWL|TQWL|CKWL)/)?.[1] ?? "WL";
    const base = isRemote ? 72 : 88;
    const penalty = isRemote ? step * 1.45 : step;
    const percent = Math.max(5, Math.min(85, Math.round(base - pos * penalty)));
    const classAvg = CLASS_WL_AVG[classCode] ?? 60;
    const avg = isRemote ? Math.max(25, classAvg - 18) : classAvg;
    const tone = percent >= 80 ? "green" : percent >= 50 ? "amber" : percent >= 20 ? "orange" : "red";
    const summary =
      percent >= 70
        ? "Good chance of confirmation"
        : percent >= 45
          ? "Moderate confirmation chance"
          : percent >= 20
            ? "Low confirmation chance"
            : "Unlikely to confirm";

    return {
      percent,
      tone,
      summary,
      averageNote: `Avg. ~${avg}% for ${queueLabel} in ${className} (estimated trend).`,
    };
  }

  if (
    label.startsWith("NOT") ||
    label.startsWith("N/A") ||
    label.startsWith("REGRET") ||
    label.startsWith("CANCEL")
  ) {
    return {
      percent: 0,
      tone: "red",
      summary: "No seats available",
      averageNote: `Booking is closed or unavailable in ${className}.`,
    };
  }

  return {
    percent: null,
    tone: "slate",
    summary: "Confirmation estimate unavailable",
    averageNote: `Live status is needed to estimate ${className} confirmation.`,
  };
};
