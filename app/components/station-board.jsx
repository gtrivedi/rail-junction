"use client";

import { useState } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SensorsIcon from "@mui/icons-material/Sensors";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { describeDelay } from "@/lib/format";
import { summarizeBoard } from "@/lib/station-board";
import PlatformTag from "./platform-tag";
import TrainBadge from "./train-badge";
import { PrimaryButton } from "./ui";

// What each tile shows when clicked: the title above the list and its empty message.
const VIEWS = TEXT.results.board;

const SOON_COUNT = 4;

// Station names in the built-in list are in capitals, so show them as "Kanpur Anwarganj".
const Heading = styled(Typography)({
  fontSize: "1.25rem",
  fontWeight: 600,
  lineHeight: 1.5,
  textTransform: "capitalize",
});

const Muted = styled(Typography)(({ theme }) => ({ color: theme.vars.palette.text.secondary }));

const Soon = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(2.5),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 16,
}));

const SoonTitle = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  fontSize: "1.25rem",
  fontWeight: 600,
  "& svg": { color: theme.vars.palette.primary.main },
}));

const SoonList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 2),
  padding: 0,
  listStyle: "none",
}));

const SoonRow = styled("li")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "3.5rem minmax(0, 1fr)",
  alignItems: "baseline",
  columnGap: theme.spacing(1.5),
  padding: theme.spacing(1.25, 0),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  "&:last-of-type": { borderBottom: 0 },
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "4rem minmax(0, 1fr) auto" },
}));

const Time = styled("span")({ fontSize: "1.125rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" });

const Arrives = styled("span")(({ theme }) => ({
  display: "block",
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
}));

const TrainText = styled("span")({ minWidth: 0, fontWeight: 500 });

// Space between the train badge (number and type) and the train name.
const BadgeSlot = styled("span")(({ theme }) => ({ marginRight: theme.spacing(1) }));

const Ellipsis = styled("span")({
  display: "block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const Towards = styled("span")(({ theme }) => ({
  gridColumn: "2",
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
  [theme.breakpoints.up("md")]: { gridColumn: "auto", textAlign: "right" },
}));

const Tiles = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(9.5rem, 1fr))",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2),
}));

const TileBase = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== "selected",
})(({ theme, selected }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  padding: theme.spacing(2),
  border: `1px solid ${selected ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
  borderRadius: 16,
  textAlign: "left",
  ...(selected && { boxShadow: `0 0 0 1px ${theme.vars.palette.primary.main}` }),
  "&:focus-visible": { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: 2 },
}));

const StaticTile = styled("div")(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 16,
}));

const TileLabel = styled("span")(({ theme }) => ({
  display: "block",
  fontSize: "0.875rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const TileValue = styled("span")(({ theme }) => ({
  display: "block",
  margin: theme.spacing(0.5, 0),
  fontSize: "2rem",
  fontWeight: 700,
  lineHeight: 1.2,
  color: theme.vars.palette.primary.dark,
  fontVariantNumeric: "tabular-nums",
}));

// Two clock times side by side, so smaller than a count and kept on one line.
const TimeValue = styled(TileValue)({ fontSize: "1.625rem", whiteSpace: "nowrap" });

const TileNote = styled("span")(({ theme }) => ({
  display: "block",
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const ListWrap = styled("div")(({ theme }) => ({ marginTop: theme.spacing(3) }));

const ListHeading = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  fontSize: "1.125rem",
  fontWeight: 600,
}));

const List = styled("ul")(({ theme }) => ({
  margin: 0,
  padding: 0,
  listStyle: "none",
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
}));

const ListRow = styled("li")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "3.5rem minmax(0, 1fr)",
  alignItems: "center",
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(0.5),
  padding: theme.spacing(1.25, 1.5),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  "&:last-of-type": { borderBottom: 0 },
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "4rem minmax(0, 2fr) minmax(0, 1.2fr) auto",
  },
}));

const Meta = styled("span")(({ theme }) => ({
  gridColumn: "2",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(0.75),
  [theme.breakpoints.up("md")]: { gridColumn: "auto", justifyContent: "flex-end" },
}));

const Pill = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  height: 24,
  borderRadius: 8,
  fontSize: "0.8125rem",
  fontWeight: 500,
  backgroundColor: theme.vars.palette.tone[tone].bg,
  color: theme.vars.palette.tone[tone].fg,
}));

// "to Bhiwani Junction", or "from Kanpur Central" for a train that ends here.
const describeTowards = (train) =>
  train?.stopType === "DESTINATION"
    ? `${TEXT.results.stationBoard.from} ${train?.from}`
    : `${TEXT.results.stationBoard.to} ${train?.to}`;

// The clock time that matters at this station: leaving, or arriving for a train that ends here.
function ClockCell({ train }) {
  return (
    <Time>
      {train?.departureTime || train?.arrivalTime}
      {train?.departureTime ? null : <Arrives>{TEXT.results.stationBoard.arrives}</Arrives>}
    </Time>
  );
}

function StatusPill({ train }) {
  if (train?.status === "CANCELLED") {
    return <Pill tone="red" label={TEXT.results.stationBoard.cancelled} />;
  }

  const delay = describeDelay(train?.delayMinutes);
  return delay ? <Pill tone={delay.tone} label={delay.text} /> : null;
}

function TrainName({ train }) {
  return (
    <TrainText>
      <Ellipsis>
        <BadgeSlot>
          <TrainBadge number={train?.trainNumber} name={train?.trainName} />
        </BadgeSlot>
        {train?.trainName}
      </Ellipsis>
    </TrainText>
  );
}

// A count you can click to list those trains.
function CountTile({ label, value, note, view, selectedView, onSelect }) {
  const selected = selectedView === view;

  return (
    <TileBase
      selected={selected}
      aria-pressed={selected}
      aria-label={`${label}: ${value}. ${selected ? TEXT.results.stationBoard.hide : TEXT.results.stationBoard.show} ${TEXT.results.stationBoard.theseTrains}`}
      onClick={() => onSelect(selected ? null : view)}
    >
      <TileLabel>{label}</TileLabel>
      <TileValue>{value}</TileValue>
      <TileNote>{note}</TileNote>
    </TileBase>
  );
}

// Live board for one station. Click a count to see which trains it is made of.
export default function StationBoard({ board }) {
  const [view, setView] = useState(null);

  const groups = summarizeBoard(board?.trains);
  const soon = groups.leavingSoon.slice(0, SOON_COUNT);
  const shown = view ? groups[view] : [];

  const firstOut = groups.firstOut?.departureTime;
  const lastOut = groups.lastOut?.departureTime;

  return (
    <>
      <Heading component="h3">
        {board?.stationName?.toLowerCase()} ({board?.stationCode})
      </Heading>

      <Soon>
        <SoonTitle component="h4">
          <AccessTimeIcon fontSize="small" />
          {TEXT.results.stationBoard.leavingSoon}
        </SoonTitle>
        <Muted variant="body2">{TEXT.results.stationBoard.bookedTimes}</Muted>

        {soon.length > 0 ? (
          <SoonList>
            {soon.map((train) => (
              <SoonRow key={train?.trainNumber}>
                <ClockCell train={train} />
                <TrainName train={train} />
                <Towards>{describeTowards(train)}</Towards>
              </SoonRow>
            ))}
          </SoonList>
        ) : (
          <Muted variant="body2" sx={{ my: 2 }}>
            {TEXT.results.stationBoard.noneLeaving}
          </Muted>
        )}

        <PrimaryButton
          tone={COLORS.cardTones.stationExplorer}
          type="button"
          startIcon={<SensorsIcon />}
          endIcon={<ArrowForwardIcon />}
          onClick={() => setView("all")}
          sx={{ justifyContent: "space-between" }}
        >
          {TEXT.results.stationBoard.liveBoard} · {groups.leavingSoon.length}{" "}
          {groups.leavingSoon.length === 1
            ? TEXT.results.stationBoard.departure
            : TEXT.results.stationBoard.departures}{" "}
          {TEXT.results.stationBoard.due}
        </PrimaryButton>
      </Soon>

      <Tiles>
        <CountTile
          label={TEXT.results.stationBoard.trainsDue}
          value={groups.all.length}
          note={TEXT.results.stationBoard.windowNote}
          view="all"
          selectedView={view}
          onSelect={setView}
        />
        <CountTile
          label={TEXT.results.stationBoard.startHere}
          value={groups.starting.length}
          note={TEXT.results.stationBoard.beginJourney}
          view="starting"
          selectedView={view}
          onSelect={setView}
        />
        <CountTile
          label={TEXT.results.stationBoard.endHere}
          value={groups.ending.length}
          note={TEXT.results.stationBoard.finishJourney}
          view="ending"
          selectedView={view}
          onSelect={setView}
        />
        <CountTile
          label={TEXT.results.stationBoard.passThrough}
          value={groups.passing.length}
          note={TEXT.results.stationBoard.stopOnWay}
          view="passing"
          selectedView={view}
          onSelect={setView}
        />
        <StaticTile>
          <TileLabel>{TEXT.results.stationBoard.firstLast}</TileLabel>
          <TimeValue>{firstOut ? `${firstOut} · ${lastOut}` : "–"}</TimeValue>
          <TileNote>{TEXT.results.stationBoard.inWindow}</TileNote>
        </StaticTile>
      </Tiles>

      {!view ? (
        <Muted variant="body2" sx={{ mt: 1.5 }}>
          {TEXT.results.stationBoard.tapHint}
        </Muted>
      ) : null}

      {view ? (
        <ListWrap>
          <ListHeading component="h4">
            {shown.length}{" "}
            {shown.length === 1 ? TEXT.results.stationBoard.train : TEXT.results.stationBoard.trains}{" "}
            {VIEWS[view].title}
          </ListHeading>

          {shown.length === 0 ? (
            <Muted variant="body2">{VIEWS[view].empty}</Muted>
          ) : (
            <List>
              {shown.map((train) => (
                <ListRow key={train?.trainNumber}>
                  <ClockCell train={train} />
                  <TrainName train={train} />
                  <Towards>{describeTowards(train)}</Towards>
                  <Meta>
                    <PlatformTag platform={train?.platform} />
                    <StatusPill train={train} />
                  </Meta>
                </ListRow>
              ))}
            </List>
          )}
        </ListWrap>
      ) : null}
    </>
  );
}
