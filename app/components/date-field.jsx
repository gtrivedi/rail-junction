"use client";

import { useState } from "react";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { todayIso } from "@/lib/dates";
import { LabeledTextField } from "./ui";

// Same indigo to violet gradient as the main buttons, so the selected day matches them.
const GRADIENT = "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)";

// Reads "Mon 7 Dec 2026" in the field.
const dayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const fullDayFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const toIso = (year, monthIndex, day) =>
  new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);

const Header = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 8,
});

const MonthTitle = styled("span")({ fontSize: "0.9375rem", fontWeight: 600 });

const Grid = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(7, 36px)",
  rowGap: 4,
});

const Weekday = styled("span")(({ theme }) => ({
  textAlign: "center",
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
}));

const DayButton = styled("button", {
  shouldForwardProp: (prop) => prop !== "selected" && prop !== "isToday",
})(({ theme, selected, isToday }) => ({
  width: 36,
  height: 36,
  margin: 0,
  padding: 0,
  border: 0,
  borderRadius: "50%",
  background: selected ? GRADIENT : "transparent",
  boxShadow: isToday && !selected ? `inset 0 0 0 1.5px ${theme.vars.palette.primary.main}` : "none",
  color: selected ? "#ffffff" : theme.vars.palette.text.primary,
  font: "inherit",
  fontSize: "0.875rem",
  fontWeight: selected || isToday ? 600 : 400,
  cursor: "pointer",
  transition: "background-color 150ms ease",
  "&:hover:not(:disabled)": {
    backgroundColor: selected ? undefined : theme.vars.palette.action.hover,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 2,
  },
  "&:disabled": {
    color: theme.vars.palette.text.disabled,
    cursor: "default",
  },
}));

const Footer = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: 8,
  paddingTop: 8,
  borderTop: `1px solid ${theme.vars.palette.divider}`,
}));

// One month at a time. Days before `min` are shown but cannot be picked.
function Calendar({ value, min, onPick, onClear }) {
  const today = todayIso();
  const [shown, setShown] = useState(() => (value || today).slice(0, 7));
  const year = Number(shown.slice(0, 4));
  const month = Number(shown.slice(5, 7)) - 1;

  const shiftMonth = (delta) =>
    setShown(new Date(Date.UTC(year, month + delta, 1)).toISOString().slice(0, 7));
  const atFirstMonth = shown <= min.slice(0, 7);

  // Empty boxes before day 1, so the first day lands under its weekday (Sunday first).
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  return (
    <>
      <Header>
        <IconButton
          size="small"
          aria-label={TEXT.shared.calendar.previousMonth}
          onClick={() => shiftMonth(-1)}
          disabled={atFirstMonth}
        >
          <ChevronLeftIcon />
        </IconButton>
        <MonthTitle>{monthFormat.format(new Date(Date.UTC(year, month, 1)))}</MonthTitle>
        <IconButton
          size="small"
          aria-label={TEXT.shared.calendar.nextMonth}
          onClick={() => shiftMonth(1)}
        >
          <ChevronRightIcon />
        </IconButton>
      </Header>

      <Grid>
        {TEXT.shared.calendar.weekdays.map((name) => (
          <Weekday key={name}>{name}</Weekday>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={`blank-${index}`} />;
          const iso = toIso(year, month, day);
          const selected = iso === value;
          return (
            <DayButton
              key={iso}
              type="button"
              disabled={iso < min}
              selected={selected}
              isToday={iso === today}
              aria-pressed={selected}
              aria-current={iso === today ? "date" : undefined}
              aria-label={fullDayFormat.format(new Date(`${iso}T00:00:00Z`))}
              onClick={() => onPick(iso)}
            >
              {day}
            </DayButton>
          );
        })}
      </Grid>

      <Footer>
        <Button size="small" onClick={onClear} disabled={!value}>
          {TEXT.shared.calendar.clear}
        </Button>
        <Button size="small" onClick={() => onPick(today)} disabled={today < min}>
          {TEXT.shared.calendar.today}
        </Button>
      </Footer>
    </>
  );
}

// A date field with a calendar popover. It takes and gives "YYYY-MM-DD" text just like the
// native date input it replaces: onChange receives an event whose target.value is that text.
export default function DateField({ label, value = "", onChange, min = "" }) {
  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);

  const openPicker = (element) => setAnchor(element.closest(".MuiInputBase-root") ?? element);
  const pick = (iso) => {
    setAnchor(null);
    onChange?.({ target: { value: iso } });
  };
  const handleKeyDown = (event) => {
    // Enter would submit the form, so it opens the calendar instead.
    if (["Enter", " ", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      openPicker(event.currentTarget);
    }
  };

  const parsedDate = value ? new Date(`${value}T00:00:00Z`) : null;
  const formattedValue =
    parsedDate && !Number.isNaN(parsedDate.getTime()) ? dayFormat.format(parsedDate) : "";

  return (
    <>
      <LabeledTextField
        label={label}
        value={formattedValue}
        placeholder={TEXT.shared.calendar.placeholder}
        autoComplete="off"
        slotProps={{
          htmlInput: {
            readOnly: true,
            "aria-haspopup": "dialog",
            "aria-expanded": open,
            onClick: (event) => openPicker(event.currentTarget),
            onKeyDown: handleKeyDown,
          },
          input: {
            endAdornment: <CalendarMonthOutlinedIcon fontSize="small" color="action" />,
          },
        }}
      />

      <Popover
        open={open}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: 0.75,
              p: 2,
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              backgroundImage: "none",
              boxShadow: "0 18px 40px -12px rgba(15, 23, 42, 0.28)",
            },
          },
        }}
      >
        <Calendar value={value} min={min} onPick={pick} onClear={() => pick("")} />
      </Popover>
    </>
  );
}
