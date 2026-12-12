"use client";

import { useState } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { TEXT } from "@/lib/constants";
import { coachOrderAtStation, getCoachGroup } from "@/lib/coach";
import { extractTrainNumber } from "@/lib/trains";
import { isValidTrainNumber } from "@/lib/validators";
import { SECTION } from "@/lib/sections";
import Card, { ErrorMessage, Hint, TrainHeader, UpdatedAt } from "./card";
import TrainInput from "./train-input";
import TrainLoader from "./train-loader";
import { LabeledTextField, PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";

const RAKE_LABELS = {
  LHB: TEXT.cards.coach.lhb,
  ICF: TEXT.cards.coach.icf,
  TRAINSET: TEXT.cards.coach.trainset,
};

const forwardAllBut = (...names) => ({
  shouldForwardProp: (prop) => !names.includes(prop),
});

const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    alignItems: "end",
  },
}));

const Result = styled("div")(({ theme }) => ({ marginTop: theme.spacing(2) }));

const Facts = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  color: theme.vars.palette.text.secondary,
}));

const StationField = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2),
  maxWidth: 420,
}));

const OptionText = styled("span")({
  display: "block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const ReversalMark = styled("span")(({ theme }) => ({
  color: theme.vars.palette.text.secondary,
}));

const Direction = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(2),
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
}));

const CoachGrid = styled("ol")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(3.5rem, 1fr))",
  gap: theme.spacing(0.75),
  margin: theme.spacing(0.75, 0, 0),
  padding: 0,
  listStyle: "none",
}));

// Colour comes from the coach group (engine, AC, sleeper, seater, general, pantry, other).
const groupColours = (theme, group) => ({
  backgroundColor: theme.vars.palette.coach[group].bg,
  color: theme.vars.palette.coach[group].fg,
});

const Coach = styled("li", forwardAllBut("group"))(({ theme, group }) => ({
  padding: theme.spacing(0.75, 0.5),
  borderRadius: 8,
  textAlign: "center",
  ...groupColours(theme, group),
}));

const CoachName = styled("p")({ margin: 0, fontSize: "0.8125rem", fontWeight: 700 });

const CoachClass = styled("p")({ margin: 0, fontSize: "0.65rem", opacity: 0.8 });

const Summary = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
}));

const SummaryItem = styled("li", forwardAllBut("group"))(({ theme, group }) => ({
  padding: theme.spacing(0.5, 1),
  borderRadius: 6,
  fontSize: "0.8125rem",
  fontWeight: 500,
  ...groupColours(theme, group),
}));

const Reversal = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(1.5),
  color: theme.vars.palette.text.secondary,
}));

export default function CoachCard() {
  const [trainText, setTrainText] = useState("");
  const [formError, setFormError] = useState("");
  // The station the coach order is shown for. Kept with the train number so a new
  // search starts again at that train's first station.
  const [picked, setPicked] = useState({ trainNumber: "", code: "" });
  const { loading, error, result, run } = useLookup();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trainNumber = extractTrainNumber(trainText);
    if (!isValidTrainNumber(trainNumber)) {
      setFormError(TEXT.shared.pickTrain);
      return;
    }
    setFormError("");
    run(`/api/coach-position?${new URLSearchParams({ train: trainNumber })}`);
  };

  const position = result?.data;
  const stops = position?.stops ?? [];
  const reversalCodes = new Set((position?.reversalStations ?? []).map((station) => station?.code));
  const stationCode =
    picked.trainNumber === position?.trainNumber &&
    stops.some((stop) => stop?.code === picked.code)
      ? picked.code
      : stops[0]?.code ?? "";
  const order = coachOrderAtStation({
    coaches: position?.coaches,
    stops,
    reversalStations: position?.reversalStations,
    stationCode,
  });
  const selectedStop = stops.find((stop) => stop?.code === stationCode) ?? null;
  const facts = [
    RAKE_LABELS[position?.rakeType],
    position?.totalCoaches ? `${position.totalCoaches} ${TEXT.cards.coach.coaches}` : "",
    position?.hasLocomotive
      ? order.reversed
        ? TEXT.cards.coach.engineOtherEnd
        : TEXT.cards.coach.engineSameEnd
      : TEXT.cards.coach.selfPropelled,
    position?.pushPull ? TEXT.cards.coach.pushPull : "",
  ].filter(Boolean);

  return (
    <Card
      id={SECTION.coach}
      tone="violet"
      title={TEXT.pages.coach.name}
      description={TEXT.cards.coach.description}
    >
      <Form onSubmit={handleSubmit}>
        <TrainInput label={TEXT.shared.trainLabel} value={trainText} onChange={setTrainText} />
        <PrimaryButton disabled={loading} inlineFrom="md">
          {loading ? TEXT.shared.checking : TEXT.cards.coach.show}
        </PrimaryButton>
      </Form>

      {loading ? <TrainLoader message={TEXT.cards.coach.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>
      {!loading && !result && !error && !formError ? (
        <Hint>{TEXT.cards.coach.hint}</Hint>
      ) : null}

      {position ? (
        <Result>
          <TrainHeader number={position?.trainNumber} name={position?.trainName} />
          <Facts variant="body2">{facts.join(" · ")}</Facts>

          {stops.length > 0 ? (
            <StationField>
              <Autocomplete
                size="small"
                disableClearable
                options={stops}
                value={selectedStop}
                onChange={(_event, stop) => {
                  if (!stop?.code) return;
                  setPicked({ trainNumber: position?.trainNumber, code: stop.code });
                }}
                getOptionLabel={(stop) =>
                  stop ? `${stop.name} (${stop.code})` : ""
                }
                isOptionEqualToValue={(option, value) => option?.code === value?.code}
                renderOption={({ key, ...optionProps }, stop) => (
                  <li key={key} {...optionProps}>
                    <OptionText>
                      {stop?.name} ({stop?.code})
                      {reversalCodes.has(stop?.code) ? (
                        <ReversalMark>{TEXT.cards.coach.reversalMark}</ReversalMark>
                      ) : null}
                    </OptionText>
                  </li>
                )}
                renderInput={(params) => (
                  <LabeledTextField {...params} label={TEXT.cards.coach.station} />
                )}
              />
            </StationField>
          ) : null}

          <Direction variant="caption">
            {order.engineChangesHere
              ? TEXT.cards.coach.reversesHere
              : order.reversed
                ? TEXT.cards.coach.reversedEarlier
                : position?.reversalStations?.length > 0
                  ? TEXT.cards.coach.sameEndHere
                  : TEXT.cards.coach.sameEndAlways}{" "}
            {position?.hasLocomotive ? TEXT.cards.coach.engine : TEXT.cards.coach.front} →
          </Direction>
          <CoachGrid>
            {order.coaches?.map((coach) => (
              <Coach
                key={coach?.sequence}
                group={getCoachGroup(coach)}
                title={`${coach?.name} · ${coach?.className}`}
              >
                <CoachName>{coach?.name}</CoachName>
                <CoachClass>{coach?.classCode}</CoachClass>
              </Coach>
            ))}
          </CoachGrid>

          <Summary>
            {position?.summary?.map((item) => (
              <SummaryItem
                key={item?.classCode}
                group={getCoachGroup({ type: item?.type, classCode: item?.classCode })}
                title={item?.className}
              >
                {item?.classCode} × {item?.coaches}
              </SummaryItem>
            ))}
          </Summary>

          {position?.reversalStations?.length > 0 ? (
            <Reversal variant="caption">
              The engine changes ends at{" "}
              {position.reversalStations.map((station) => station?.name).join(", ")}. Pick one of
              those stations, or any station after it, to see the coaches the other way round.
            </Reversal>
          ) : null}
        </Result>
      ) : null}

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
