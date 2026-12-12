// All dates in this app are treated as Indian Standard Time (IST = UTC+5:30),
// because train schedules are published in IST.
const IST_OFFSET_MINUTES = 330;

// Today's date in IST, as "YYYY-MM-DD".
export const todayIso = () =>
  new Date(Date.now() + IST_OFFSET_MINUTES * 60_000).toISOString().slice(0, 10);

// Adds (or subtracts) days from a "YYYY-MM-DD" date and returns "YYYY-MM-DD".
export const addDaysIso = (iso, days) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
};

// Milliseconds timestamp of 00:00 IST on the given "YYYY-MM-DD" date.
export const startOfDayIstMs = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day) - IST_OFFSET_MINUTES * 60_000;
};

// Turns "minutes since midnight of the start date" into a clock time.
// Example: 1530 minutes -> { time: "01:30", dayOffset: 1 } (01:30 the next day).
export const clockFromMinutes = (totalMinutes) => {
  const dayOffset = Math.floor(totalMinutes / 1440);
  const minuteOfDay = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = String(Math.floor(minuteOfDay / 60)).padStart(2, "0");
  const minutes = String(minuteOfDay % 60).padStart(2, "0");
  return { time: `${hours}:${minutes}`, dayOffset };
};
