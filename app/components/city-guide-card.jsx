"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { styled } from "@mui/material/styles";
import { CITY_GUIDES } from "@/lib/city-guides";
import { TEXT } from "@/lib/constants";
import { formatDuration } from "@/lib/format";
import { PAGES } from "@/lib/pages";
import { SECTION } from "@/lib/sections";
import { STATIONS, fixStationCode, getStationName } from "@/lib/stations";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";
import { useAppContext } from "./app-context";
import Card, { ErrorMessage } from "./card";
import StationInput from "./station-input";
import TrainLoader from "./train-loader";
import { PrimaryButton, forwardAllBut } from "./ui";

const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) auto",
    alignItems: "end",
  },
}));

const ActiveBar = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));

const GuideTitle = styled("h3")({
  margin: 0,
  fontSize: "1.125rem",
  fontWeight: 700,
  lineHeight: 1.35,
});

const GuideSubtitle = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.25, 0, 0),
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const ClearChip = styled("button")(({ theme }) => ({
  appearance: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  fontFamily: "inherit",
  fontSize: "0.8125rem",
  fontWeight: 600,
  "& svg": { fontSize: 16, color: theme.vars.palette.text.secondary },
  "&:hover": { borderColor: theme.vars.palette.surface.teal.accent },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.surface.teal.accent}`,
    outlineOffset: 2,
  },
}));

const WinnerBanner = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5, 2),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  fontSize: "0.9375rem",
  "& svg": { fontSize: 20, flexShrink: 0, marginTop: 2 },
}));

const StationList = styled("ul")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
}));

const StationCard = styled("li")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
  padding: theme.spacing(2, 2.25),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
}));

const StationLeft = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.5),
  flex: "1 1 260px",
  minWidth: 0,
}));

const RankBadge = styled("span", forwardAllBut("top"))(({ theme, top }) => ({
  display: "inline-grid",
  placeItems: "center",
  flexShrink: 0,
  width: 28,
  height: 28,
  marginTop: 2,
  borderRadius: "50%",
  backgroundColor: top
    ? theme.vars.palette.primary.main
    : theme.vars.palette.surface.indigo.bg,
  color: top ? "#ffffff" : theme.vars.palette.surface.indigo.accent,
  fontSize: "0.8125rem",
  fontWeight: 700,
}));

const StationInfo = styled("div")({ minWidth: 0, flex: 1 });

const StationTitleRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const StationCode = styled("span")(({ theme }) => ({
  padding: "2px 7px",
  borderRadius: 6,
  backgroundColor: theme.vars.palette.surface.indigo.bg,
  border: `1px solid ${theme.vars.palette.surface.indigo.border}`,
  color: theme.vars.palette.surface.indigo.accent,
  fontSize: "0.75rem",
  fontWeight: 700,
}));

const StationName = styled("span")({
  fontSize: "1rem",
  fontWeight: 700,
});

const StationMeta = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const RoutesLine = styled("p")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(0.5),
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
  "& svg": { fontSize: 15, flexShrink: 0, marginTop: 2 },
}));

const StationRight = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  textAlign: "left",
  flexShrink: 0,
  [theme.breakpoints.up("sm")]: {
    alignItems: "flex-end",
    textAlign: "right",
  },
}));

const TrainCount = styled("span")(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 700,
  lineHeight: 1.1,
  color: theme.vars.palette.surface.emerald.accent,
}));

const CountNote = styled("span")(({ theme }) => ({
  fontSize: "0.75rem",
  color: theme.vars.palette.text.secondary,
}));

const NoDirect = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const ActionRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(0.75),
}));

const ActionLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "& svg": { fontSize: 15 },
  "&:hover": { textDecoration: "underline" },
}));

const MixUpBox = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.75, 2.25),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.surface.amber.border}`,
  backgroundColor: theme.vars.palette.surface.amber.bg,
  color: theme.vars.palette.text.primary,
}));

const MixUpHeading = styled("p")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  margin: 0,
  fontSize: "0.875rem",
  fontWeight: 700,
  color: theme.vars.palette.surface.amber.accent,
  "& svg": { fontSize: 18 },
}));

const MixUpList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(0.75, 0, 0),
  paddingLeft: theme.spacing(2.5),
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
  "li + li": { marginTop: theme.spacing(0.5) },
}));

const extractCode = (text) => {
  const match = (text ?? "").match(/\(([A-Z0-9]{1,6})\)\s*$/i);
  const raw = match ? match[1] : (text ?? "").split(/\s+/)[0];
  return fixStationCode(normalizeStationCode(raw));
};

// Finds a curated city guide for a station code, or builds one from the station list by city name.
const resolveCityForStation = (code, maxFallbackStations = 8) => {
  if (!code) return null;
  const curated = CITY_GUIDES.find((guide) =>
    guide?.stations?.some((station) => station?.code === code),
  );
  if (curated) return curated;

  const fullName = getStationName(code);
  const cityWord = fullName.split(/\s+/)[0];
  const matches = STATIONS.filter(
    (s) =>
      s?.code === code ||
      (cityWord?.length >= 3 && s?.name?.toUpperCase()?.startsWith(`${cityWord.toUpperCase()} `)),
  ).slice(0, maxFallbackStations);

  const list = matches.length > 0 ? matches : [{ code, name: fullName }];
  return {
    id: code.toLowerCase(),
    name: cityWord || fullName,
    hubCode: code,
    stations: list.map((s) => ({
      code: s?.code,
      name: s?.name,
      type: "",
      trainsPerDay: null,
      originating: 0,
      distanceKm: 0,
      majorRoutes: "",
    })),
    mixUps: [],
  };
};

// Fetches today's direct trains from each station in the city (one request per station).
// The same train can come back from more than one station's query, so it is counted once.
const fetchCityRuns = async (stationCodes, toCode, date, { apiRoutes, buildApiUrl, defaultQuota }) => {
  const settled = await Promise.allSettled(
    stationCodes.map(async (fromCode) => {
      const url = buildApiUrl(apiRoutes?.availability, {
        from: fromCode,
        to: toCode,
        date,
        quota: defaultQuota,
      });
      const response = await fetch(url, { cache: "no-store" });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error ?? TEXT.cards.cityGuide.loadError);
      return Array.isArray(body?.data) ? body.data : [];
    }),
  );

  const seen = new Set();
  const trains = [];
  for (const item of settled) {
    if (item.status !== "fulfilled") continue;
    for (const train of item.value) {
      const key = `${train?.trainNumber}-${train?.from?.code}-${train?.to?.code}-${train?.from?.time ?? ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      trains.push(train);
    }
  }

  return {
    trains,
    failed: settled.filter((item) => item.status !== "fulfilled").length,
  };
};

export default function CityGuideCard() {
  const { today, config, apiRoutes, buildApiUrl } = useAppContext();
  const copy = TEXT.cards.cityGuide;
  const [cityInput, setCityInput] = useState("");
  const [destInput, setDestInput] = useState("");
  const [activeStation, setActiveStation] = useState("");
  const [activeDest, setActiveDest] = useState("");
  const [cityTrains, setCityTrains] = useState(null);
  const [failedStations, setFailedStations] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef(0);

  const city = useMemo(
    () => resolveCityForStation(activeStation, config?.maxFallbackCityStations),
    [activeStation, config?.maxFallbackCityStations],
  );

  const handleSubmit = (event) => {
    event?.preventDefault?.();
    const fromCode = extractCode(cityInput);
    const toCode = extractCode(destInput);
    if (!isValidStationCode(fromCode)) return;

    setActiveStation(fromCode);
    const requestId = ++requestRef.current;
    if (isValidStationCode(toCode) && today) {
      setActiveDest(toCode);
      setLoading(true);
      setError("");
      setCityTrains(null);
      setFailedStations(0);
      const stationCodes =
        resolveCityForStation(fromCode, config?.maxFallbackCityStations)
          ?.stations?.map((station) => station?.code)
          .filter(Boolean) ?? [fromCode];
      fetchCityRuns(stationCodes, toCode, today, {
        apiRoutes,
        buildApiUrl,
        defaultQuota: config?.defaultQuota,
      }).then(({ trains, failed }) => {
        if (requestId !== requestRef.current) return;
        if (failed === stationCodes.length) {
          setError(copy.loadError);
        } else {
          setCityTrains(trains);
          setFailedStations(failed);
        }
        setLoading(false);
      });
    } else {
      requestRef.current += 1;
      setActiveDest("");
      setCityTrains(null);
      setError("");
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCityInput("");
    setDestInput("");
    setActiveStation("");
    setActiveDest("");
    requestRef.current += 1;
    setCityTrains(null);
    setFailedStations(0);
    setError("");
    setLoading(false);
  };

  const ranked = useMemo(() => {
    if (!city) return [];
    const trains = cityTrains;
    if (!activeDest || !Array.isArray(trains)) {
      return city?.stations?.map((station) => ({ station, count: null, fastest: null })) ?? [];
    }

    const byStation = new Map();
    for (const train of trains) {
      const code = fixStationCode(train?.from?.code ?? "");
      if (!code) continue;
      const current = byStation.get(code) ?? { count: 0, fastest: Infinity };
      current.count += 1;
      if (Number.isFinite(train?.durationMinutes) && train.durationMinutes < current.fastest) {
        current.fastest = train.durationMinutes;
      }
      byStation.set(code, current);
    }

    // Departure stations the live API returned but the city list does not have (e.g. ASH, GTNR).
    const knownCodes = new Set((city?.stations ?? []).map((station) => station?.code));
    const extraStations = [...byStation.keys()]
      .filter((code) => !knownCodes.has(code))
      .map((code) => ({
        code,
        name: getStationName(code),
        type: "",
        trainsPerDay: null,
        originating: 0,
        distanceKm: 0,
        majorRoutes: "",
      }));

    return [...(city?.stations ?? []), ...extraStations]
      .map((station) => {
        const stats = byStation.get(station?.code);
        return {
          station,
          count: stats?.count ?? 0,
          fastest: Number.isFinite(stats?.fastest) ? stats.fastest : null,
        };
      })
      .sort(
        (a, b) =>
          (b?.count ?? 0) - (a?.count ?? 0) ||
          (b?.station?.trainsPerDay ?? 0) - (a?.station?.trainsPerDay ?? 0),
      );
  }, [activeDest, city, cityTrains]);

  const topMatch = activeDest && !loading && ranked?.[0]?.count > 0 ? ranked[0] : null;
  const destName = activeDest ? getStationName(activeDest) : "";

  return (
    <Card
      id={SECTION.cityGuide}
      tone="teal"
      title={copy.title}
      description={copy.description}
    >
      <Form onSubmit={handleSubmit}>
        <StationInput
          label={copy.stationLabel}
          value={cityInput}
          onChange={setCityInput}
          placeholder={copy.stationPlaceholder}
          showSearchIcon
        />
        <StationInput
          label={copy.destLabel}
          value={destInput}
          onChange={setDestInput}
          placeholder={copy.destPlaceholder}
          showSearchIcon
        />
        <PrimaryButton inlineFrom="md" disabled={loading}>
          {copy.submit}
        </PrimaryButton>
      </Form>

      {loading ? (
        <TrainLoader message={`Checking direct trains from ${city?.name ?? activeStation} to ${destName}…`} />
      ) : null}
      <ErrorMessage>{error}</ErrorMessage>

      {city && !loading ? (
        <>
          <ActiveBar>
            <div>
              <GuideTitle>
                {city?.name}: {city?.stations?.length}{" "}
                {city?.stations?.length === 1 ? "station" : "stations"} for long-distance trains
              </GuideTitle>
              <GuideSubtitle>
                {activeDest
                  ? `Ranked by today's direct trains to ${destName} (${activeDest}).${
                      failedStations > 0 ? copy.partialError : ""
                    }`
                  : copy.addDestHint}
              </GuideSubtitle>
            </div>
            <ClearChip type="button" onClick={handleClear}>
              <span>{copy.clear}</span>
              <CloseIcon aria-hidden="true" />
            </ClearChip>
          </ActiveBar>

          {topMatch ? (
            <WinnerBanner>
              <EmojiEventsOutlinedIcon aria-hidden="true" />
              <span>
                <strong>
                  {topMatch?.station?.name} ({topMatch?.station?.code})
                </strong>{" "}
                has the most direct trains to {destName}: {topMatch?.count} direct{" "}
                {topMatch?.count === 1 ? "train" : "trains"} today
                {topMatch?.fastest ? `, fastest ${formatDuration(topMatch.fastest)}` : ""}.
              </span>
            </WinnerBanner>
          ) : null}

          <StationList>
            {ranked.map(({ station, count, fastest }, index) => {
              const metaParts = [
                station?.type,
                station?.trainsPerDay ? `${station.trainsPerDay} trains/day` : "",
                station?.originating > 0 ? `${station.originating} start here` : "",
                station?.distanceKm > 0 ? `${station.distanceKm} km from ${city?.hubCode}` : "",
              ].filter(Boolean);

              return (
                <StationCard key={station?.code}>
                  <StationLeft>
                    {activeDest ? (
                      <RankBadge top={index === 0 && count > 0}>{index + 1}</RankBadge>
                    ) : null}
                    <StationInfo>
                      <StationTitleRow>
                        <StationCode>{station?.code}</StationCode>
                        <StationName>{station?.name}</StationName>
                      </StationTitleRow>
                      {metaParts.length > 0 ? (
                        <StationMeta>{metaParts.join(" · ")}</StationMeta>
                      ) : null}
                      {station?.majorRoutes ? (
                        <RoutesLine>
                          <LocationOnOutlinedIcon aria-hidden="true" />
                          <span>Mostly to {station.majorRoutes}</span>
                        </RoutesLine>
                      ) : null}
                    </StationInfo>
                  </StationLeft>

                  {activeDest ? (
                    <StationRight>
                      {count > 0 ? (
                        <>
                          <TrainCount>{count}</TrainCount>
                          <CountNote>direct {count === 1 ? "train" : "trains"} today</CountNote>
                          {fastest ? (
                            <CountNote>fastest {formatDuration(fastest)}</CountNote>
                          ) : null}
                          <ActionRow>
                            <ActionLink
                              href={`${PAGES.stationExplorer.path}?${config?.stationBoardQueryKey}=${encodeURIComponent(station?.code ?? "")}`}
                            >
                              {copy.seeTrains} <ArrowForwardIcon aria-hidden="true" />
                            </ActionLink>
                            <ActionLink href={PAGES.availability.path}>{copy.fares}</ActionLink>
                          </ActionRow>
                        </>
                      ) : (
                        <NoDirect>{copy.noDirect}</NoDirect>
                      )}
                    </StationRight>
                  ) : null}
                </StationCard>
              );
            })}
          </StationList>

          {city?.mixUps?.length > 0 ? (
            <MixUpBox>
              <MixUpHeading>
                <WarningAmberRoundedIcon aria-hidden="true" />
                {copy.mixUpPrefix} {city?.name}
              </MixUpHeading>
              <MixUpList>
                {city.mixUps.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </MixUpList>
            </MixUpBox>
          ) : null}
        </>
      ) : null}
    </Card>
  );
}
