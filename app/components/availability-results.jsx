"use client";

import { useState } from "react";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import FormControlLabel from "@mui/material/FormControlLabel";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { RUNNING_DAYS, TEXT } from "@/lib/constants";
import {
  estimateConfirmation,
  formatDayOffset,
  formatDuration,
  getClassName,
  toneFromLabel,
} from "@/lib/format";
import { fixStationCode } from "@/lib/stations";
import { getTrainType } from "@/lib/trains";
import FareText from "./fare-text";
import TrainBadge from "./train-badge";
import { forwardAllBut } from "./ui";

// Usual order of coaches, highest comfort first. Unknown codes go last.
const CLASS_ORDER = ["1A", "EA", "2A", "3A", "3E", "SL", "CC", "EC", "2S", "FC"];

const classRank = (classCode) => {
  const index = CLASS_ORDER.indexOf(classCode);
  return index === -1 ? CLASS_ORDER.length : index;
};

// One column per class that appears in any train, so the same class lines up down the table.
const getClassColumns = (trains) => {
  const codes = new Set(trains.flatMap((train) => train?.classes?.map((item) => item?.classCode) ?? []));
  return [...codes].sort((a, b) => classRank(a) - classRank(b) || a.localeCompare(b));
};

const hasSeats = (train) =>
  train?.classes?.some((item) => item?.label?.startsWith("AVL")) ?? false;

const Wrapper = styled("div")(({ theme }) => ({ marginTop: theme.spacing(2.5) }));

const SummaryRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1.5),
}));

const FilterGroup = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(0.5, 2),
}));

// Green only when some train has seats; grey when none does, so "0" does not look like good news.
const SeatsCount = styled("span", forwardAllBut("none"))(({ theme, none }) => ({
  fontWeight: 600,
  color: none ? theme.vars.palette.text.secondary : theme.vars.palette.success.main,
}));

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// "2026-12-03" -> "Thu, 3 Dec"
const formatTravelDate = (isoDate) =>
  isoDate ? dateFormat.format(new Date(`${isoDate}T00:00:00Z`)) : "";

const Count = styled("span")({ fontWeight: 600 });

const EmptyMessage = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(2),
  textAlign: "center",
  color: theme.vars.palette.text.secondary,
  border: `1px dashed ${theme.vars.palette.outline.strong}`,
  borderRadius: 12,
}));

// On wide screens the rows sit in a bordered table frame. The frame scrolls on its own,
// so the header row stays visible at the top while the trains scroll under it.
const Frame = styled("div")(({ theme }) => ({
  [theme.breakpoints.up("md")]: {
    overflow: "auto",
    maxHeight: "70vh",
    border: `1px solid ${theme.vars.palette.divider}`,
    borderRadius: 12,
  },
}));

const Inner = styled("div")(({ theme }) => ({
  [theme.breakpoints.up("md")]: { minWidth: "52rem" },
}));

// Medium screens and up: name | journey | one narrow column per class.
const HeaderRow = styled("div", forwardAllBut("template"))(({ theme, template }) => ({
  display: "none",
  // Opaque base under the tinted colour, so the rows do not show through while stuck.
  backgroundColor: theme.vars.palette.background.paper,
  backgroundImage: `linear-gradient(${theme.vars.palette.action.hover}, ${theme.vars.palette.action.hover})`,
  color: theme.vars.palette.text.secondary,
  fontSize: "0.8125rem",
  fontWeight: 600,
  [theme.breakpoints.up("md")]: {
    display: "grid",
    position: "sticky",
    top: 0,
    zIndex: 1,
    alignItems: "center",
    gap: theme.spacing(1.5),
    gridTemplateColumns: template,
    padding: theme.spacing(1, 1.5),
    borderBottom: `1px solid ${theme.vars.palette.divider}`,
  },
}));

const ClassHeading = styled("span")({ textAlign: "center" });

const RowList = styled("ul")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
  margin: 0,
  padding: 0,
  listStyle: "none",
  [theme.breakpoints.up("md")]: { gap: 0 },
}));

const Row = styled("li", forwardAllBut("template"))(({ theme, template }) => ({
  padding: theme.spacing(1.5),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
  [theme.breakpoints.up("md")]: {
    display: "grid",
    alignItems: "center",
    gap: theme.spacing(1.5),
    gridTemplateColumns: template,
    padding: theme.spacing(1.25, 1.5),
    border: 0,
    borderBottom: `1px solid ${theme.vars.palette.divider}`,
    borderRadius: 0,
    "&:last-of-type": { borderBottom: 0 },
  },
}));

const NameBlock = styled("div")({ minWidth: 0 });

const TrainName = styled("p")({ margin: 0, fontWeight: 600, lineHeight: 1.35 });

const BadgeSlot = styled("div")(({ theme }) => ({ marginTop: theme.spacing(0.5) }));

const DaysRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 3,
  marginTop: theme.spacing(0.75),
}));

const DayDot = styled("span", forwardAllBut("active"))(({ theme, active }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 20,
  height: 20,
  borderRadius: 5,
  fontSize: "0.6875rem",
  fontWeight: active ? 700 : 500,
  lineHeight: 1,
  backgroundColor: active
    ? theme.vars.palette.surface.indigo.bg
    : "transparent",
  border: `1px solid ${active ? theme.vars.palette.surface.indigo.border : theme.vars.palette.divider}`,
  color: active
    ? theme.vars.palette.surface.indigo.accent
    : theme.vars.palette.text.disabled,
}));

const TrainMetaRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(0.5),
  marginTop: theme.spacing(0.75),
}));

const MetaPill = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.tone?.[tone] ?? theme.vars.palette.tone.slate;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    padding: "2px 7px",
    borderRadius: 6,
    fontSize: "0.7rem",
    fontWeight: 600,
    lineHeight: 1.3,
    backgroundColor: palette?.bg,
    color: palette?.fg,
    "& svg": { fontSize: 12 },
  };
});

function RunningDaysStrip({ days }) {
  if (!Array.isArray(days) || days.length === 0) return null;
  const activeSet = new Set(days.map((day) => String(day ?? "").toUpperCase()));
  const activeNames = RUNNING_DAYS.filter((day) => activeSet.has(day.code)).map((day) => day.name);
  const label =
    activeNames.length === 7
      ? TEXT.results.runsDaily
      : `${TEXT.results.runsOn} ${activeNames.join(", ")}`;

  return (
    <DaysRow aria-label={label} title={label}>
      {RUNNING_DAYS.map((day) => {
        const active = activeSet.has(day.code);
        return (
          <DayDot key={day.code} active={active} title={`${day.name}${active ? " (runs)" : ""}`}>
            {day.short}
          </DayDot>
        );
      })}
    </DaysRow>
  );
}

const Journey = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(1),
  [theme.breakpoints.up("md")]: { marginTop: 0, paddingRight: theme.spacing(1) },
}));

const Times = styled("p")({
  margin: 0,
  fontSize: "0.9375rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
});

const DayShift = styled("span")(({ theme }) => ({
  fontWeight: 400,
  color: theme.vars.palette.text.secondary,
}));

const Stations = styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

// Station names arrive in capitals, so lower-case them and let CSS capitalise each word.
const StationName = styled("span")({ textTransform: "capitalize" });

// Phones: a small grid of class chips under each train. Wide screens: the cells join the row grid.
const CellGroup = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(5rem, 1fr))",
  gap: theme.spacing(1),
  marginTop: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: { display: "contents" },
}));

// A class this train doesn't run is hidden on phones; the table keeps an empty cell to stay aligned.
const Cell = styled("div", forwardAllBut("missing"))(({ theme, missing }) => ({
  ...(missing && { display: "none" }),
  [theme.breakpoints.up("md")]: { display: "block" },
}));

const MobileLabel = styled("span")(({ theme }) => ({
  display: "block",
  marginBottom: theme.spacing(0.25),
  textAlign: "center",
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
  [theme.breakpoints.up("md")]: { display: "none" },
}));

const SeatChip = styled(Chip, forwardAllBut("tone"))(({ theme, tone }) => ({
  position: "relative",
  display: "flex",
  height: "auto",
  minHeight: 28,
  borderRadius: 8,
  fontSize: "0.8125rem",
  fontWeight: 600,
  backgroundColor: theme.vars.palette.tone[tone].bg,
  color: theme.vars.palette.tone[tone].fg,
  "& .MuiChip-label": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    padding: theme.spacing(0.75, 1, 0.5),
    whiteSpace: "normal",
  },
}));

// Paper icon in the top-right corner of each class chip, colour-coded by confirmation probability.
const PROBABILITY_THEME = {
  green: { fg: "#059669", bg: "#ecfdf5", border: "#6ee7b7", darkFg: "#6ee7b7" },
  amber: { fg: "#d97706", bg: "#fffbeb", border: "#fcd34d", darkFg: "#fcd34d" },
  orange: { fg: "#ea580c", bg: "#fff7ed", border: "#fdba74", darkFg: "#fdba74" },
  red: { fg: "#dc2626", bg: "#fef2f2", border: "#fca5a5", darkFg: "#fda4af" },
  slate: { fg: "#475569", bg: "#f8fafc", border: "#cbd5e1", darkFg: "#cbd5e1" },
};

const ConfirmTrigger = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = PROBABILITY_THEME[tone] ?? PROBABILITY_THEME.slate;
  return {
    position: "absolute",
    top: 3,
    right: 3,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 18,
    height: 18,
    borderRadius: 5,
    border: `1px solid ${palette.border}`,
    backgroundColor: palette.bg,
    color: palette.fg,
    lineHeight: 1,
    cursor: "help",
    transition: "transform 150ms ease",
    "& svg": { fontSize: 12 },
    "&:hover": { transform: "scale(1.1)" },
    "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 1 },
    ...theme.applyStyles("dark", {
      backgroundColor: "rgba(15, 23, 42, 0.75)",
      borderColor: palette.darkFg,
      color: palette.darkFg,
    }),
  };
});

const ConfirmPanel = styled("div")({
  minWidth: "12.5rem",
  maxWidth: "15rem",
  fontSize: "0.8125rem",
  lineHeight: 1.4,
});

const ConfirmHead = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  fontWeight: 700,
}));

const ConfirmPercent = styled("span", forwardAllBut("tone"))(({ tone }) => ({
  color: (PROBABILITY_THEME[tone] ?? PROBABILITY_THEME.slate).darkFg,
}));

const ConfirmTrack = styled("div")(({ theme }) => ({
  height: 5,
  margin: theme.spacing(0.75, 0),
  borderRadius: 999,
  backgroundColor: "rgba(255, 255, 255, 0.18)",
  overflow: "hidden",
}));

const ConfirmFill = styled("div", forwardAllBut("tone", "percent"))(({ tone, percent }) => ({
  height: "100%",
  width: `${percent ?? 0}%`,
  borderRadius: 999,
  backgroundColor: (PROBABILITY_THEME[tone] ?? PROBABILITY_THEME.slate).fg,
}));

const ConfirmSummary = styled("p")({ margin: 0, fontWeight: 500 });

const ConfirmAvg = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.75rem",
  opacity: 0.85,
}));

function ConfirmationBadge({ item }) {
  const { percent, tone, summary, averageNote } = estimateConfirmation(item);
  const percentText = percent != null ? `${percent}%` : "N/A";
  const label = `Confirmation probability: ${percentText}. ${summary}`;

  return (
    <Tooltip
      arrow
      enterTouchDelay={0}
      title={
        <ConfirmPanel>
          <ConfirmHead>
            <span>Confirmation chance</span>
            <ConfirmPercent tone={tone}>{percentText}</ConfirmPercent>
          </ConfirmHead>
          {percent != null ? (
            <ConfirmTrack>
              <ConfirmFill tone={tone} percent={percent} />
            </ConfirmTrack>
          ) : null}
          <ConfirmSummary>{summary}</ConfirmSummary>
          <ConfirmAvg>{averageNote}</ConfirmAvg>
        </ConfirmPanel>
      }
    >
      <ConfirmTrigger tone={tone} tabIndex={0} role="img" aria-label={label}>
        <DescriptionOutlinedIcon />
      </ConfirmTrigger>
    </Tooltip>
  );
}

const Status = styled("span")({ display: "block" });

const NoSeat = styled("span")(({ theme }) => ({
  display: "block",
  padding: theme.spacing(0.75, 0),
  textAlign: "center",
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.disabled,
}));

const Legend = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(1),
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

// The original railway text sits on the status; the fare below it has its own breakup tooltip.
// The corner icon shows the estimated confirmation probability on hover.
function SeatCell({ item, train, date, quota }) {
  if (!item) return <NoSeat>–</NoSeat>;

  return (
    <SeatChip
      tone={toneFromLabel(item?.label)}
      label={
        <>
          <ConfirmationBadge item={item} />
          <Status title={item?.detail || item?.label}>{item?.label}</Status>
          {item?.fare != null && date ? (
            <FareText
              fare={item?.fare}
              trainNumber={train?.trainNumber}
              from={train?.from?.code}
              to={train?.to?.code}
              date={date}
              classCode={item?.classCode}
              quota={quota}
            />
          ) : null}
        </>
      }
    />
  );
}

// Table on wide screens, one small card per train on phones.
export default function AvailabilityResults({ trains, date, quota, fromCode, toCode }) {
  const [onlySeats, setOnlySeats] = useState(false);
  const [onlyPremium, setOnlyPremium] = useState(false);
  const [onlySuperfast, setOnlySuperfast] = useState(false);
  const [onlyExactStations, setOnlyExactStations] = useState(false);

  const expectedFrom = fixStationCode(fromCode);
  const expectedTo = fixStationCode(toCode);

  const columns = getClassColumns(trains);
  const visibleTrains = trains.filter((train) => {
    if (onlySeats && !hasSeats(train)) return false;
    if (onlyExactStations && expectedFrom && expectedTo) {
      if (
        fixStationCode(train?.from?.code) !== expectedFrom ||
        fixStationCode(train?.to?.code) !== expectedTo
      ) {
        return false;
      }
    }
    if (onlyPremium || onlySuperfast) {
      const type = getTrainType(train?.trainNumber, train?.trainName);
      if (!((onlyPremium && type === "premium") || (onlySuperfast && type === "superfast"))) {
        return false;
      }
    }
    return true;
  });
  const withSeats = visibleTrains.filter(hasSeats).length;

  const template = `minmax(11rem, 2.2fr) minmax(10rem, 1.2fr) repeat(${columns.length}, minmax(4.75rem, 1fr))`;

  return (
    <Wrapper>
      <SummaryRow>
        <Typography variant="body2" color="text.primary">
          <Count>{visibleTrains.length}</Count>{" "}
          {visibleTrains.length === 1 ? TEXT.results.train : TEXT.results.trains}
          {date ? ` ${TEXT.results.on} ${formatTravelDate(date)}` : ""} ·{" "}
          <SeatsCount none={withSeats === 0}>
            {withSeats} {TEXT.results.withSeats}
          </SeatsCount>
        </Typography>
        <FilterGroup>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={onlyPremium}
                onChange={(event) => setOnlyPremium(event?.target?.checked ?? false)}
              />
            }
            label={TEXT.results.onlyPremium}
            slotProps={{ typography: { variant: "body2", color: "text.secondary" } }}
          />
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={onlySuperfast}
                onChange={(event) => setOnlySuperfast(event?.target?.checked ?? false)}
              />
            }
            label={TEXT.results.onlySuperfast}
            slotProps={{ typography: { variant: "body2", color: "text.secondary" } }}
          />
          {expectedFrom && expectedTo ? (
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={onlyExactStations}
                  onChange={(event) => setOnlyExactStations(event?.target?.checked ?? false)}
                />
              }
              label={`${TEXT.results.onlyExactStations} (${expectedFrom} → ${expectedTo})`}
              slotProps={{ typography: { variant: "body2", color: "text.secondary" } }}
            />
          ) : null}
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={onlySeats}
                onChange={(event) => setOnlySeats(event?.target?.checked ?? false)}
              />
            }
            label={TEXT.results.onlySeats}
            slotProps={{ typography: { variant: "body2", color: "text.secondary" } }}
          />
        </FilterGroup>
      </SummaryRow>

      {visibleTrains.length === 0 ? (
        <EmptyMessage variant="body2">
          {onlyPremium || onlySuperfast || onlyExactStations
            ? TEXT.results.noFilterMatch
            : TEXT.results.noSeats}
        </EmptyMessage>
      ) : (
        <Frame>
          <Inner>
            <HeaderRow aria-hidden="true" template={template}>
              <span>{TEXT.results.trainColumn}</span>
              <span>{TEXT.results.journeyColumn}</span>
              {columns.map((classCode) => (
                <ClassHeading key={classCode} title={getClassName(classCode)}>
                  {classCode}
                </ClassHeading>
              ))}
            </HeaderRow>

            <RowList>
              {visibleTrains.map((train, index) => (
                <Row
                  key={`${train?.trainNumber}-${train?.from?.code}-${train?.to?.code}-${train?.from?.time ?? ""}-${index}`}
                  template={template}
                >
                  <NameBlock>
                    <TrainName>{train?.trainName}</TrainName>
                    <BadgeSlot>
                      <TrainBadge number={train?.trainNumber} name={train?.trainName} />
                    </BadgeSlot>
                    <RunningDaysStrip days={train?.runningDays} />
                    {train?.distanceKm || typeof train?.hasPantry === "boolean" ? (
                      <TrainMetaRow>
                        {train?.distanceKm ? (
                          <MetaPill tone="superfast">{train.distanceKm} km</MetaPill>
                        ) : null}
                        {train?.distanceKm && train?.durationMinutes > 0 ? (
                          <MetaPill tone="premium">
                            {Math.round(train.distanceKm / (train.durationMinutes / 60))} km/h avg
                          </MetaPill>
                        ) : null}
                        {typeof train?.hasPantry === "boolean" ? (
                          <MetaPill tone={train.hasPantry ? "green" : "amber"}>
                            <RestaurantOutlinedIcon aria-hidden="true" />
                            <span>
                              {train.hasPantry ? TEXT.results.pantry : TEXT.results.noPantry}
                            </span>
                          </MetaPill>
                        ) : null}
                      </TrainMetaRow>
                    ) : null}
                  </NameBlock>

                  <Journey>
                    <Times>
                      {train?.from?.time} → {train?.to?.time}
                      <DayShift>
                        {formatDayOffset(train?.to?.dayOffset - train?.from?.dayOffset)}
                      </DayShift>
                    </Times>
                    <Stations>
                      <StationName>{train?.from?.name?.toLowerCase()}</StationName> (
                      {train?.from?.code}) →{" "}
                      <StationName>{train?.to?.name?.toLowerCase()}</StationName> (
                      {train?.to?.code}) · {formatDuration(train?.durationMinutes)}
                    </Stations>
                  </Journey>

                  <CellGroup>
                    {columns.map((classCode) => {
                      const item = train?.classes?.find((entry) => entry?.classCode === classCode);
                      return (
                        <Cell key={classCode} missing={!item}>
                          <MobileLabel title={getClassName(classCode)}>{classCode}</MobileLabel>
                          <SeatCell item={item} train={train} date={date} quota={quota} />
                        </Cell>
                      );
                    })}
                  </CellGroup>
                </Row>
              ))}
            </RowList>
          </Inner>
        </Frame>
      )}

      <Legend variant="caption">
        <strong>{TEXT.results.classes}</strong>{" "}
        {columns.map((classCode) => `${classCode} = ${getClassName(classCode)}`).join(" · ")}
      </Legend>
      <Legend variant="caption">
        <strong>{TEXT.results.seats}</strong> {TEXT.results.seatLegend}
      </Legend>
    </Wrapper>
  );
}
