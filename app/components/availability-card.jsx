"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import HistoryIcon from "@mui/icons-material/History";
import RouteIcon from "@mui/icons-material/Route";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import TrainIcon from "@mui/icons-material/Train";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { DEFAULT_QUOTA, QUOTAS, TEXT } from "@/lib/constants";
import { COLORS } from "@/lib/colors";
import { apiFetch } from "@/lib/human-client";
import { extractTrainNumber } from "@/lib/trains";
import {
  isValidIsoDate,
  isValidStationCode,
  isValidTrainNumber,
  normalizeStationCode,
} from "@/lib/validators";
import AvailabilityResults from "./availability-results";
import { SECTION } from "@/lib/sections";
import Card, { ErrorMessage, Hint, UpdatedAt } from "./card";
import DateField from "./date-field";
import DateStrip from "./date-strip";
import FreeBadge from "./free-badge";
import StationInput from "./station-input";
import TrainInput from "./train-input";
import TrainLoader from "./train-loader";
import { LabeledTextField, PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";
import { useToday } from "./use-today";

const RECENT_STORAGE_KEY = "rj_recent_find_routes";
const MAX_RECENT_ROUTES = 5;
const EMPTY_RECENT = [];
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
let recentListeners = [];
let cachedRecentRaw = null;
let cachedRecentList = EMPTY_RECENT;

const subscribeRecent = (listener) => {
  recentListeners.push(listener);
  return () => {
    recentListeners = recentListeners.filter((l) => l !== listener);
  };
};

const getRecentSnapshot = () => {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY) ?? "[]";
    if (raw === cachedRecentRaw) return cachedRecentList;
    const parsed = JSON.parse(raw);
    cachedRecentRaw = raw;
    cachedRecentList = Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT_ROUTES) : EMPTY_RECENT;
    return cachedRecentList;
  } catch {
    return EMPTY_RECENT;
  }
};

const getServerRecentSnapshot = () => EMPTY_RECENT;

const writeRecentRoute = (fromCode, toCode) => {
  const prev = getRecentSnapshot();
  const next = [
    { from: fromCode, to: toCode },
    ...prev.filter((r) => !(r?.from === fromCode && r?.to === toCode)),
  ].slice(0, MAX_RECENT_ROUTES);
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    cachedRecentRaw = null;
    recentListeners.forEach((l) => l());
  } catch {
    // Ignore storage errors.
  }
};

const weekdayOf = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? "" : WEEKDAYS[d.getUTCDay()];
};

const addDays = (iso, days) => {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const RecentRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1.25),
}));

// Wide screens: the stations take the first row; date, quota and button share the second;
// the date strip is the last row.
const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) auto",
  },
}));

const Column = styled("div")({ minWidth: 0 });

// Below lg the button comes after the date strip (order 1); from lg it sits beside the fields.
const ButtonColumn = styled("div")(({ theme }) => ({
  order: 1,
  [theme.breakpoints.up("lg")]: {
    order: 0,
    display: "flex",
    alignItems: "flex-end",
  },
}));

// On phones the tabs share the full row, each with its icon above a short label; from sm they sit
// side by side with the full label. On touch screens every tab stays 44px tall.
const ModeSwitch = styled(ToggleButtonGroup)(({ theme }) => ({
  width: "100%",
  "& .MuiToggleButton-root": {
    flex: 1,
    minWidth: 0,
    flexDirection: "column",
    gap: theme.spacing(0.25),
    minHeight: 52,
    padding: theme.spacing(0.75, 0.5),
    fontSize: "0.875rem",
    lineHeight: 1.25,
    textTransform: "none",
    fontWeight: 600,
    "&:not(.Mui-selected)": { color: theme.vars.palette.text.secondary },
  },
  [theme.breakpoints.up("sm")]: {
    width: "auto",
    "& .MuiToggleButton-root": {
      flex: "0 0 auto",
      flexDirection: "row",
      gap: theme.spacing(0.75),
      minHeight: 0,
      padding: theme.spacing(0.75, 1.25),
      fontSize: "0.9375rem",
      whiteSpace: "nowrap",
      "@media (pointer: coarse)": { minHeight: 44 },
    },
  },
}));

// Phones show the short tab label, wider screens the full one.
const ShortLabel = styled("span")(({ theme }) => ({
  [theme.breakpoints.up("sm")]: { display: "none" },
}));

const FullLabel = styled("span")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("sm")]: { display: "inline" },
}));

// The mode tabs and the "Free to check" chip share one row.
const ModeRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

// The train field sits in its own outlined box, with a short note under it.
const TrainBox = styled("div")(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
  [theme.breakpoints.up("lg")]: { gridColumn: "1 / -1" },
}));

const FieldNote = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(1),
  color: theme.vars.palette.text.secondary,
}));

// The two stations share a softly shaded box, with the swap button between them.
const StationBox = styled("div")(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(2),
  borderRadius: 12,
  backgroundColor: theme.vars.palette.action.hover,
  [theme.breakpoints.up("lg")]: { gridColumn: "1 / -1" },
}));

// Side by side on wide screens; stacked on phones, with the swap button in between.
const StationRow = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr",
  justifyItems: "stretch",
  gap: theme.spacing(1),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "end",
  },
}));

const SwapButton = styled(IconButton)(({ theme }) => ({
  justifySelf: "center",
  width: 40,
  height: 40,
  [theme.breakpoints.up("sm")]: { justifySelf: "auto" },
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.outline.strong}`,
  color: theme.vars.palette.text.secondary,
}));

const StripSlot = styled("div")(({ theme }) => ({
  minWidth: 0,
  [theme.breakpoints.up("lg")]: { order: 1, gridColumn: "1 / -1" },
}));

const Message = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(2),
  color: theme.vars.palette.text.secondary,
}));

export default function AvailabilityCard() {
  // "route": every train between two stations. "train": one train between two stations.
  // "emu": EMU and MEMU locals between two stations (a date but no quota).
  const [mode, setMode] = useState("route");
  const [trainText, setTrainText] = useState("");
  const [resultMode, setResultMode] = useState("route");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [pickedDate, setPickedDate] = useState("");
  const [quota, setQuota] = useState(DEFAULT_QUOTA);
  const [resultQuota, setResultQuota] = useState(DEFAULT_QUOTA);
  const [formError, setFormError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [resultDate, setResultDate] = useState("");
  const [resultFrom, setResultFrom] = useState("");
  const [resultTo, setResultTo] = useState("");
  const [countsByDate, setCountsByDate] = useState({});
  const [countsByWeekday, setCountsByWeekday] = useState({});
  const routeKeyRef = useRef("");
  const weekFetchRef = useRef(0);
  const recentRoutes = useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    getServerRecentSnapshot,
  );
  const { loading, error, result, run } = useLookup();

  // Until the user picks a date, use today.
  const today = useToday();
  const date = pickedDate || today;

  // Record exact count for the active route result and fill the other 6 weekdays on a new route.
  useEffect(() => {
    if (resultMode !== "route" || !Array.isArray(result?.data) || !resultFrom || !resultTo || !resultDate) {
      return;
    }
    const routeKey = `${resultFrom}-${resultTo}-${resultQuota}`;
    const isNewRoute = routeKeyRef.current !== routeKey;
    routeKeyRef.current = routeKey;
    const count = result.data.length;
    const dayCode = weekdayOf(resultDate);

    queueMicrotask(() => {
      setCountsByDate((prev) =>
        isNewRoute ? { [resultDate]: count } : { ...prev, [resultDate]: count },
      );
      setCountsByWeekday((prev) =>
        isNewRoute
          ? dayCode
            ? { [dayCode]: count }
            : {}
          : dayCode
            ? { ...prev, [dayCode]: count }
            : prev,
      );
    });

    if (!isNewRoute) return;
    const fetchId = ++weekFetchRef.current;
    const base = resultDate >= today ? resultDate : today;
    const otherDays = [];
    for (let offset = 1; offset <= 6; offset += 1) {
      const iso = addDays(base, offset);
      if (iso) otherDays.push(iso);
    }
    (async () => {
      for (const iso of otherDays) {
        if (weekFetchRef.current !== fetchId) return;
        try {
          const query = new URLSearchParams({
            from: resultFrom,
            to: resultTo,
            date: iso,
            quota: resultQuota,
          });
          const res = await apiFetch(`/api/availability?${query}`, { cache: "no-store" });
          if (!res.ok) continue;
          const json = await res.json().catch(() => null);
          if (weekFetchRef.current !== fetchId) return;
          if (!Array.isArray(json?.data)) continue;
          const cnt = json.data.length;
          const wd = weekdayOf(iso);
          setCountsByDate((prev) => ({ ...prev, [iso]: cnt }));
          if (wd) setCountsByWeekday((prev) => ({ ...prev, [wd]: cnt }));
        } catch {
          // Ignore individual background day errors.
        }
      }
    })();
  }, [result, resultMode, resultFrom, resultTo, resultDate, resultQuota, today]);

  const search = (searchDate, overrideFrom, overrideTo) => {
    const fromCode = normalizeStationCode(overrideFrom ?? from);
    const toCode = normalizeStationCode(overrideTo ?? to);
    const trainNumber = mode === "train" ? extractTrainNumber(trainText) : "";

    if (mode === "train" && !isValidTrainNumber(trainNumber)) {
      setFormError(TEXT.shared.pickTrain);
      return;
    }
    if (!isValidStationCode(fromCode) || !isValidStationCode(toCode)) {
      setFormError(TEXT.cards.availability.needStations);
      return;
    }
    if (fromCode === toCode) {
      setFormError(TEXT.cards.availability.sameStation);
      return;
    }
    if (!isValidIsoDate(searchDate)) {
      setFormError(TEXT.cards.availability.needDate);
      return;
    }

    setFormError("");
    setHasSearched(true);
    setResultDate(searchDate);
    setResultFrom(fromCode);
    setResultTo(toCode);
    setResultMode(mode);
    setResultQuota(quota);
    if (mode === "route") writeRecentRoute(fromCode, toCode);

    const query = new URLSearchParams({ from: fromCode, to: toCode, date: searchDate, quota });
    if (trainNumber) query.set("train", trainNumber);
    run(`/api/availability?${query}`);
  };

  // Results belong to the mode they were searched in, so switching tabs hides the old ones.
  const handleModeChange = (_event, nextMode) => {
    if (!nextMode) return;
    setMode(nextMode);
    setFormError("");
    setHasSearched(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    search(date);
  };

  // Clicking a day always selects it. Once a search has been done, it also checks
  // that day straight away, so you can step through dates without pressing the button.
  // Each check uses one request from the monthly allowance.
  const handlePickDate = (nextDate) => {
    setPickedDate(nextDate);
    if (hasSearched) search(nextDate);
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const isTrainMode = mode === "train";
  const showResult = resultMode === mode;
  const trains = showResult ? result?.data : undefined;

  return (
    <Card
      id={SECTION.availability}
      tone="indigo"
      title={TEXT.pages.availability.name}
      description={TEXT.cards.availability.description}
      action={<FreeBadge label={TEXT.cards.availability.freeToCheck} />}
    >
      <ModeRow>
        <ModeSwitch exclusive size="small" value={mode} onChange={handleModeChange}>
          <ToggleButton value="route">
            <RouteIcon fontSize="small" />
            <ShortLabel>{TEXT.cards.availability.searchByRouteShort}</ShortLabel>
            <FullLabel>{TEXT.cards.availability.searchByRoute}</FullLabel>
          </ToggleButton>
          <ToggleButton value="train">
            <TrainIcon fontSize="small" />
            <ShortLabel>{TEXT.cards.availability.specificTrainShort}</ShortLabel>
            <FullLabel>{TEXT.cards.availability.specificTrain}</FullLabel>
          </ToggleButton>
        </ModeSwitch>
      </ModeRow>

      <Form onSubmit={handleSubmit}>
        {isTrainMode ? (
          <TrainBox>
            <TrainInput
              label={TEXT.cards.availability.train}
              value={trainText}
              onChange={setTrainText}
              placeholder={TEXT.cards.availability.trainPlaceholder}
              showSearchIcon
            />
            <FieldNote variant="caption">{TEXT.cards.availability.trainNote}</FieldNote>
            <FieldNote variant="caption">{TEXT.cards.availability.trainOnly}</FieldNote>
          </TrainBox>
        ) : null}

        <StationBox>
          <StationRow>
            <StationInput
              label={TEXT.cards.availability.boarding}
              value={from}
              onChange={setFrom}
              placeholder={TEXT.cards.availability.boardingPlaceholder}
              showSearchIcon
            />
            <SwapButton onClick={handleSwap} aria-label={TEXT.cards.availability.swap}>
              <SwapHorizIcon fontSize="small" />
            </SwapButton>
            <StationInput
              label={TEXT.cards.availability.destination}
              value={to}
              onChange={setTo}
              placeholder={TEXT.cards.availability.destinationPlaceholder}
              showSearchIcon
            />
          </StationRow>
          <FieldNote variant="caption">{TEXT.cards.availability.cityNote}</FieldNote>
        </StationBox>

        <Column>
          <DateField
            label={TEXT.cards.availability.date}
            value={date}
            onChange={(event) => setPickedDate(event.target.value)}
            min={today}
          />
        </Column>

        <Column>
          <LabeledTextField
            select
            label={TEXT.cards.availability.quota}
            value={quota}
            onChange={(event) => setQuota(event.target.value)}
            slotProps={{ select: { native: true } }}
          >
            {QUOTAS.map(({ code, label }) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </LabeledTextField>
        </Column>

        <ButtonColumn>
          <PrimaryButton tone={COLORS.cardTones.availability} disabled={loading} inlineFrom="lg">
            {loading ? TEXT.cards.availability.checking : TEXT.cards.availability.check}
          </PrimaryButton>
        </ButtonColumn>

        <StripSlot>
          {mode === "route" && recentRoutes.length > 0 ? (
            <RecentRow>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 600 }}
              >
                <HistoryIcon sx={{ fontSize: 15 }} />
                Recent:
              </Typography>
              {recentRoutes.map((route) => {
                const label = `${route.from} → ${route.to}`;
                return (
                  <Chip
                    key={label}
                    label={label}
                    size="small"
                    variant="outlined"
                    clickable
                    onClick={() => {
                      setFrom(route.from);
                      setTo(route.to);
                      search(date, route.from, route.to);
                    }}
                  />
                );
              })}
            </RecentRow>
          ) : null}

          <DateStrip
            selectedDate={date}
            today={today}
            countsByDate={mode === "route" ? countsByDate : null}
            countsByWeekday={mode === "route" ? countsByWeekday : null}
            onSelect={handlePickDate}
          />
        </StripSlot>
      </Form>

      {loading && showResult ? (
        <TrainLoader
          message={
            isTrainMode
              ? TEXT.cards.availability.checkingTrain
              : TEXT.cards.availability.checkingRoute
          }
        />
      ) : null}
      <ErrorMessage>{formError || (showResult ? error : "")}</ErrorMessage>
      {!loading && !trains && !(showResult && error) && !formError ? (
        <Hint>
          {isTrainMode
            ? TEXT.cards.availability.hintTrain
            : TEXT.cards.availability.hintRoute}
        </Hint>
      ) : null}

      {trains?.length === 0 ? (
        <Message variant="body2">
          {isTrainMode ? TEXT.results.noTrainOnDate : TEXT.results.noTrains}
        </Message>
      ) : null}

      {trains?.length > 0 ? (
        <AvailabilityResults
          trains={trains}
          date={resultDate}
          quota={resultQuota}
          fromCode={resultFrom}
          toCode={resultTo}
        />
      ) : null}

      {showResult ? <UpdatedAt isoTime={result?.meta?.fetchedAt} /> : null}
    </Card>
  );
}
