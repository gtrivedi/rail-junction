"use client";

import { useState } from "react";
import TrainIcon from "@mui/icons-material/Train";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { describeDelay, formatDayOffset } from "@/lib/format";
import { extractTrainNumber } from "@/lib/trains";
import { isValidIsoDate, isValidTrainNumber } from "@/lib/validators";
import { SECTION } from "@/lib/sections";
import Card, { ErrorMessage, Hint, TrainHeader, UpdatedAt } from "./card";
import PlatformTag from "./platform-tag";
import TrainInput from "./train-input";
import TrainLoader from "./train-loader";
import DateField from "./date-field";
import { PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";
import { useToday } from "./use-today";

// Banner colour (a theme tone) for each phase of the journey.
const PHASE_TONES = { RUNNING: "running", NOT_STARTED: "slate", COMPLETED: "green" };

// Theme colour for the delay shown under a stop's expected time.
const DELAY_COLOURS = { green: "success", orange: "warning", red: "error" };

const DateActionRow = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    alignItems: "end",
  },
}));

const Result = styled("div")(({ theme }) => ({ marginTop: theme.spacing(2) }));

const PhaseBanner = styled("p", {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  margin: theme.spacing(1, 0, 0),
  padding: theme.spacing(1, 1.5),
  borderRadius: 12,
  fontSize: "0.9375rem",
  backgroundColor: theme.vars.palette.tone[tone].bg,
  color: theme.vars.palette.tone[tone].fg,
}));

const Timeline = styled("ol")(({ theme }) => ({
  margin: theme.spacing(2, 0, 0, 1),
  padding: 0,
  listStyle: "none",
  borderLeft: `2px solid ${theme.vars.palette.divider}`,
}));

const Stop = styled("li")(({ theme }) => ({
  position: "relative",
  paddingBottom: theme.spacing(2),
  paddingLeft: theme.spacing(2.5),
  "&:last-of-type": { paddingBottom: 0 },
}));

// Dot on the timeline: green = departed, hollow = upcoming.
// The last station crossed gets a train icon instead (see TrainMarker).
const Dot = styled("span", {
  shouldForwardProp: (prop) => prop !== "departed",
})(({ theme, departed }) => ({
  position: "absolute",
  top: 4,
  left: -9,
  width: 16,
  height: 16,
  boxSizing: "border-box",
  borderRadius: "50%",
  border: "2px solid",
  backgroundColor: departed ? theme.vars.palette.success.main : theme.vars.palette.background.paper,
  borderColor: departed ? theme.vars.palette.success.main : theme.vars.palette.outline.strong,
}));

// Small train on the line, marking the last station the train crossed.
const TrainMarker = styled("span")(({ theme }) => ({
  position: "absolute",
  top: -2,
  left: -13,
  display: "grid",
  placeItems: "center",
  width: 26,
  height: 26,
  borderRadius: "50%",
  color: theme.vars.palette.primary.contrastText,
  backgroundColor: theme.vars.palette.primary.main,
  boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.3)",
  "& svg": { fontSize: 16 },
}));

const StopHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.spacing(1),
}));

// The last station crossed is indigo, so it stands out from the green departed dots.
const StopName = styled("p", {
  shouldForwardProp: (prop) => prop !== "current",
})(({ theme, current }) => ({
  margin: 0,
  fontSize: "0.9375rem",
  fontWeight: current ? 700 : 500,
  color: current ? theme.vars.palette.primary.main : undefined,
}));

const StopCode = styled("span")(({ theme }) => ({
  fontSize: "0.8125rem",
  fontWeight: 400,
  color: theme.vars.palette.text.secondary,
}));

const StopPlatform = styled(PlatformTag)(({ theme }) => ({ marginLeft: theme.spacing(0.75) }));

const TimeBlock = styled("div")({ textAlign: "right" });

const ExpectedTime = styled("p")({ margin: 0, fontSize: "0.9375rem", fontWeight: 600 });

const Delay = styled("p", {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  margin: 0,
  fontSize: "0.8125rem",
  fontWeight: 500,
  color: theme.vars.palette[DELAY_COLOURS[tone]].main,
}));

const Scheduled = styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
}));

export default function LiveStatusCard() {
  // Holds what is typed, or "12951 - Train name" after picking a suggestion.
  const [trainText, setTrainText] = useState("");
  const [pickedDate, setPickedDate] = useState("");
  const [formError, setFormError] = useState("");
  const { loading, error, result, run } = useLookup();

  // Until the user picks a date, use today.
  const today = useToday();
  const startDate = pickedDate || today;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trainNumber = extractTrainNumber(trainText);
    if (!isValidTrainNumber(trainNumber)) {
      setFormError(TEXT.shared.pickTrain);
      return;
    }
    if (!isValidIsoDate(startDate)) {
      setFormError(TEXT.cards.liveStatus.needDate);
      return;
    }
    setFormError("");
    run(`/api/live-status?${new URLSearchParams({ train: trainNumber, startDate })}`);
  };

  const status = result?.data;

  return (
    <Card
      id={SECTION.liveStatus}
      tone={COLORS.cardTones.liveStatus}
      title={TEXT.pages.liveStatus.name}
      description={TEXT.cards.liveStatus.description}
    >
      <Stack component="form" spacing={1.5} onSubmit={handleSubmit}>
        <TrainInput label={TEXT.shared.trainLabel} value={trainText} onChange={setTrainText} />
        <DateActionRow>
          <DateField
            label={TEXT.cards.liveStatus.date}
            value={startDate}
            onChange={(event) => setPickedDate(event.target.value)}
          />
          <PrimaryButton tone={COLORS.cardTones.liveStatus} inlineFrom="md" disabled={loading}>
            {loading ? TEXT.shared.checking : TEXT.cards.liveStatus.check}
          </PrimaryButton>
        </DateActionRow>
      </Stack>

      {loading ? <TrainLoader message={TEXT.cards.liveStatus.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>
      {!loading && !result && !error && !formError ? (
        <Hint>{TEXT.cards.liveStatus.hint}</Hint>
      ) : null}

      {status ? (
        <Result>
          <TrainHeader number={status?.trainNumber} name={status?.trainName} />

          <PhaseBanner tone={PHASE_TONES[status?.phase] ?? "slate"}>{status?.message}</PhaseBanner>

          <Timeline>
            {status?.stops?.map((stop) => {
              const delay = describeDelay(stop?.delayMinutes);
              return (
                <Stop key={stop?.code}>
                  {stop?.status === "CURRENT" ? (
                    <TrainMarker aria-hidden="true">
                      <TrainIcon />
                    </TrainMarker>
                  ) : (
                    <Dot departed={stop?.status === "DEPARTED"} />
                  )}
                  <StopHeader>
                    <StopName current={stop?.status === "CURRENT"}>
                      {stop?.name} <StopCode>{stop?.code}</StopCode>
                      <StopPlatform platform={stop?.platform} />
                    </StopName>
                    <TimeBlock>
                      <ExpectedTime>
                        {stop?.expectedTime}
                        {formatDayOffset(stop?.expectedDayOffset)}
                      </ExpectedTime>
                      {delay ? <Delay tone={delay.tone}>{delay.text}</Delay> : null}
                    </TimeBlock>
                  </StopHeader>
                  <Scheduled>
                    {stop?.status === "CURRENT" ? TEXT.cards.liveStatus.currentStop : ""}
                    Scheduled {stop?.scheduledTime}
                    {formatDayOffset(stop?.scheduledDayOffset)}
                  </Scheduled>
                </Stop>
              );
            })}
          </Timeline>
        </Result>
      ) : null}

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
