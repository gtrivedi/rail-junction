"use client";

import { useEffect, useRef } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { addDaysIso } from "@/lib/dates";

// How many days to show before and after the selected date.
const DAYS_BEFORE = 5;
const DAYS_AFTER = 15;

const weekdayFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  timeZone: "UTC",
});
const dayMonthFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const Strip = styled("div")(({ theme }) => ({
  position: "relative",
  display: "flex",
  gap: theme.spacing(0.75),
  overflowX: "auto",
  paddingBottom: theme.spacing(0.5),
  scrollbarWidth: "thin",
}));

const DayButton = styled(ToggleButton)(({ theme }) => ({
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  minWidth: 84,
  padding: theme.spacing(0.875, 1.5),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  fontSize: "0.8125rem",
  lineHeight: 1.25,
  textAlign: "center",
  textTransform: "none",
  "&.Mui-selected, &.Mui-selected:hover": {
    borderColor: theme.vars.palette.primary.main,
    backgroundColor: theme.vars.palette.primary.main,
    color: theme.vars.palette.primary.contrastText,
  },
  "&.Mui-disabled": {
    border: `1px solid ${theme.vars.palette.divider}`,
    color: theme.vars.palette.text.primary,
    opacity: 0.4,
  },
}));

const Line = styled("span")({ display: "block", whiteSpace: "nowrap" });
const Weekday = styled(Line)({ fontWeight: 600 });
const TrainCount = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 26,
  marginTop: 4,
  padding: "1px 8px",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 800,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  ".Mui-selected &": {
    backgroundColor: "rgba(255, 255, 255, 0.22)",
    color: theme.vars.palette.primary.contrastText,
    borderColor: "rgba(255, 255, 255, 0.35)",
  },
}));

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

// Row of buttons: the selected date plus 5 days before and 15 days after.
// Days before today can't be booked or checked, so they are shown but disabled.
export default function DateStrip({
  selectedDate,
  today,
  onSelect,
  countsByDate = null,
  countsByWeekday = null,
}) {
  const containerRef = useRef(null);

  // Keep the selected date in the middle of the row when it scrolls sideways.
  useEffect(() => {
    const container = containerRef.current;
    const chip = container?.querySelector("[data-selected='true']");
    if (!container || !chip) return;
    container.scrollTo({
      left: chip.offsetLeft - container.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    });
  }, [selectedDate]);

  // The date is empty while the server renders, so draw nothing until the browser knows today.
  if (!selectedDate) return null;

  const dates = Array.from({ length: DAYS_BEFORE + DAYS_AFTER + 1 }, (_, index) =>
    addDaysIso(selectedDate, index - DAYS_BEFORE),
  );

  return (
    <Strip
      ref={containerRef}
      role="group"
      aria-label={TEXT.results.dateStrip}
    >
      {dates.map((date) => {
        const isSelected = date === selectedDate;
        const isPast = date < today;
        const day = new Date(`${date}T00:00:00Z`);
        const weekdayCode = WEEKDAYS[day.getUTCDay()];
        const rawCount = countsByDate?.[date] ?? countsByWeekday?.[weekdayCode];
        const count = !isPast && Number.isFinite(rawCount) ? rawCount : null;

        return (
          <DayButton
            key={date}
            value={date}
            selected={isSelected}
            disabled={isPast}
            data-selected={isSelected}
            aria-pressed={isSelected}
            onChange={() => onSelect(date)}
          >
            <Weekday>{date === today ? TEXT.results.today : weekdayFormat.format(day)}</Weekday>
            <Line>{dayMonthFormat.format(day)}</Line>
            {count !== null ? <TrainCount>{count}</TrainCount> : null}
          </DayButton>
        );
      })}
    </Strip>
  );
}
