import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { describeDelay, formatDayOffset, formatDuration, formatRupees } from "@/lib/format";
import PlatformTag from "./platform-tag";
import TrainBadge from "./train-badge";

const COPY = TEXT.results.emu;

const Wrapper = styled("div")(({ theme }) => ({ marginTop: theme.spacing(2.5) }));

const Summary = styled(Typography)(({ theme }) => ({ marginBottom: theme.spacing(1.5) }));

const Count = styled("span")({ fontWeight: 600 });

// Station names in the built-in list are in capitals, so let CSS capitalise each word.
const Capitalised = styled("span")({ textTransform: "capitalize" });

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// "2026-12-08" -> "Tue, 8 Dec"
const formatTravelDate = (isoDate) =>
  isoDate ? dateFormat.format(new Date(`${isoDate}T00:00:00Z`)) : "";

const FareBox = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  gap: theme.spacing(0.5, 1.5),
  marginBottom: theme.spacing(1.5),
  padding: theme.spacing(1.5, 2),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
}));

const FareLabel = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const FareAmount = styled("span")(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 700,
  lineHeight: 1.2,
  color: theme.vars.palette.primary.dark,
  fontVariantNumeric: "tabular-nums",
}));

const FareNote = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const List = styled("ul")(({ theme }) => ({
  margin: 0,
  padding: 0,
  listStyle: "none",
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
}));

const Row = styled("li")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "4rem minmax(0, 1fr)",
  alignItems: "center",
  columnGap: theme.spacing(1.5),
  rowGap: theme.spacing(0.5),
  padding: theme.spacing(1.25, 1.5),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  "&:last-of-type": { borderBottom: 0 },
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "4.5rem minmax(0, 2fr) minmax(0, 1.2fr) auto",
  },
}));

const Time = styled("span")({ fontSize: "1.125rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" });

const Sub = styled("span")(({ theme }) => ({
  display: "block",
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
}));

const NameText = styled("span")({ minWidth: 0, fontWeight: 500 });

// The full name wraps on phones so the end station stays readable; wider rows keep one line.
const Ellipsis = styled("span")(({ theme }) => ({
  display: "block",
  [theme.breakpoints.up("md")]: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
}));

// Space between the train badge (number and type) and the train name.
const BadgeSlot = styled("span")(({ theme }) => ({ marginRight: theme.spacing(1) }));

const Journey = styled("span")(({ theme }) => ({
  gridColumn: "2",
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
  [theme.breakpoints.up("md")]: { gridColumn: "auto" },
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

const Note = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(1),
  color: theme.vars.palette.text.secondary,
}));

const EmptyMessage = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(2),
  textAlign: "center",
  color: theme.vars.palette.text.secondary,
  border: `1px dashed ${theme.vars.palette.outline.strong}`,
  borderRadius: 12,
}));

function StatusPill({ train }) {
  if (train?.status === "CANCELLED") {
    return <Pill tone="red" label={TEXT.results.stationBoard.cancelled} />;
  }

  const delay = describeDelay(train?.delayMinutes);
  return delay ? <Pill tone={delay.tone} label={delay.text} /> : null;
}

// EMU and MEMU trains between two stations, with the ordinary ticket fare when there is one.
export default function EmuResults({ data }) {
  const trains = data?.trains ?? [];
  const fare = data?.fare?.amount;
  const isToday = data?.isToday !== false;

  return (
    <Wrapper>
      <Summary variant="body2" color="text.primary">
        <Count>{trains.length}</Count> {trains.length === 1 ? COPY.train : COPY.trains} ·{" "}
        <Capitalised>{data?.from?.name?.toLowerCase()}</Capitalised> ({data?.from?.code}) →{" "}
        <Capitalised>{data?.to?.name?.toLowerCase()}</Capitalised> ({data?.to?.code}) ·{" "}
        {isToday ? COPY.window : `${formatTravelDate(data?.date)}, ${COPY.sameTime}`}
      </Summary>

      {Number.isFinite(fare) ? (
        <FareBox>
          <FareLabel>{COPY.fare}</FareLabel>
          <FareAmount>{formatRupees(fare)}</FareAmount>
          <FareNote>{COPY.fareNote}</FareNote>
        </FareBox>
      ) : null}

      {trains.length === 0 ? (
        <EmptyMessage variant="body2">{isToday ? COPY.none : COPY.noneOtherDay}</EmptyMessage>
      ) : (
        <List>
          {trains.map((train) => (
            <Row key={train?.trainNumber}>
              <Time>
                {train?.departureTime}
                <Sub>{COPY.leaves}</Sub>
              </Time>
              <NameText>
                <Ellipsis>
                  <BadgeSlot>
                    <TrainBadge number={train?.trainNumber} name={train?.trainName} />
                  </BadgeSlot>
                  {train?.trainName}
                </Ellipsis>
              </NameText>
              <Journey>
                {COPY.arrives} {train?.arrivalTime}
                {formatDayOffset(train?.arrivalDayOffset)} · {formatDuration(train?.durationMinutes)}
                {train?.runsOn ? ` · ${COPY.runs} ${train?.runsOn}` : ""}
              </Journey>
              <Meta>
                <PlatformTag platform={train?.platform} />
                <StatusPill train={train} />
              </Meta>
            </Row>
          ))}
        </List>
      )}

      {data?.unchecked > 0 ? (
        <Note variant="body2" sx={{ color: "warning.dark" }}>
          {COPY.unchecked}
        </Note>
      ) : null}
      <Note variant="caption">{isToday ? COPY.note : COPY.noteOtherDay}</Note>
    </Wrapper>
  );
}
