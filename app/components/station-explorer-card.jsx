"use client";

import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";
import { SECTION } from "@/lib/sections";
import { useAppContext } from "./app-context";
import Card, { ErrorMessage, Hint, UpdatedAt } from "./card";
import StationBoard from "./station-board";
import StationInput from "./station-input";
import TrainLoader from "./train-loader";
import { PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";

// Wide screens: the station box and the button share one row.
const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "end" },
}));

const Results = styled("div")(({ theme }) => ({ marginTop: theme.spacing(3) }));

export default function StationExplorerCard() {
  const { config, apiRoutes, buildApiUrl } = useAppContext();
  const [station, setStation] = useState("");
  const [formError, setFormError] = useState("");
  const { loading, error, result, run } = useLookup();

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get(config?.stationBoardQueryKey);
    const code = normalizeStationCode(param);
    if (!isValidStationCode(code)) return;
    Promise.resolve().then(() => {
      setStation(code);
      run(buildApiUrl(apiRoutes?.stationBoard, { code }));
    });
  }, [apiRoutes?.stationBoard, buildApiUrl, config?.stationBoardQueryKey, run]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const code = normalizeStationCode(station);

    if (!isValidStationCode(code)) {
      setFormError(TEXT.cards.stationExplorer.needStation);
      return;
    }

    setFormError("");
    run(buildApiUrl(apiRoutes?.stationBoard, { code }));
  };

  const board = result?.data;

  return (
    <Card
      id={SECTION.stationExplorer}
      tone="sky"
      title={TEXT.pages.stationExplorer.name}
      description={TEXT.cards.stationExplorer.description}
    >
      <Form onSubmit={handleSubmit}>
        <StationInput
          label={TEXT.cards.stationExplorer.label}
          value={station}
          onChange={setStation}
          placeholder={TEXT.cards.stationExplorer.placeholder}
          showSearchIcon
        />
        <PrimaryButton disabled={loading} inlineFrom="md">
          {loading ? TEXT.cards.stationExplorer.exploring : TEXT.cards.stationExplorer.explore}
        </PrimaryButton>
      </Form>

      {loading ? <TrainLoader message={TEXT.cards.stationExplorer.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>
      {!loading && !result && !error && !formError ? (
        <Hint>{TEXT.cards.stationExplorer.hint}</Hint>
      ) : null}

      {board ? (
        <Results>
          <StationBoard key={result?.meta?.fetchedAt} board={board} />
        </Results>
      ) : null}

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
