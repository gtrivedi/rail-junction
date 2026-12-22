"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import { keyframes, styled } from "@mui/material/styles";
import { CITY_GUIDES, findCityGuideByStation } from "@/lib/city-guides";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { PAGES } from "@/lib/pages";
import { SECTION } from "@/lib/sections";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";
import { useAppContext } from "./app-context";
import Card, { ErrorMessage, Hint, UpdatedAt } from "./card";
import StationBoard from "./station-board";
import StationInput from "./station-input";
import TrainLoader from "./train-loader";
import { PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Wide screens: the station box and the button share one row.
const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "end" },
}));

const Results = styled("div")(({ theme }) => ({ marginTop: theme.spacing(3) }));

const CityGuideCallout = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2.25),
  padding: theme.spacing(1.75, 2),
  borderRadius: 14,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  backgroundColor: theme.vars.palette.surface.teal.bg,
  animation: `${slideIn} 320ms ease-out both`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
}));

const CalloutText = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.25),
  minWidth: 0,
  flex: "1 1 260px",
  "& svg": {
    fontSize: 24,
    flexShrink: 0,
    marginTop: 2,
    color: theme.vars.palette.surface.teal.accent,
  },
}));

const CalloutTitle = styled("div")(({ theme }) => ({
  fontSize: "0.9375rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
}));

const CalloutSub = styled("div")(({ theme }) => ({
  marginTop: 2,
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
  lineHeight: 1.45,
}));

const CalloutLink = styled(Link)(({ theme }) => {
  const cta = COLORS.ctaGradients.teal;
  const gradient = `linear-gradient(135deg, ${cta.start} 0%, ${cta.end} 100%)`;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(0.75),
    padding: theme.spacing(0.8, 1.5),
    borderRadius: 10,
    backgroundColor: "transparent",
    border: `2px solid ${cta.border}`,
    color: cta.text,
    fontSize: "0.875rem",
    fontWeight: 700,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "transform 160ms ease, color 160ms ease, border-color 160ms ease, box-shadow 160ms ease",
    "& svg": { fontSize: 17 },
    "&:hover": {
      backgroundImage: gradient,
      borderColor: "transparent",
      color: COLORS.common.white,
      boxShadow: `0 8px 18px -8px ${cta.shadow}`,
      transform: "translateY(-1px)",
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:hover": { transform: "none" },
    },
  };
});

const HubLinksWrap = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2.5),
  paddingTop: theme.spacing(2),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
}));

const HubLinksHead = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1.25),
}));

const HubLinksLabel = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  fontSize: "0.875rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
  "& svg": { fontSize: 18, color: theme.vars.palette.surface.teal.accent },
}));

const AllCitiesLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontSize: "0.8125rem",
  fontWeight: 700,
  color: theme.vars.palette.surface.teal.accent,
  textDecoration: "none",
  "& svg": { fontSize: 15 },
  "&:hover": { textDecoration: "underline" },
}));

const HubChipRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.85),
}));

const HubChip = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.55, 1.15),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  fontSize: "0.8125rem",
  fontWeight: 600,
  textDecoration: "none",
  transition: "transform 160ms ease, border-color 160ms ease, background-color 160ms ease",
  "& span:last-of-type": {
    fontSize: "0.72rem",
    fontWeight: 800,
    color: theme.vars.palette.surface.teal.accent,
  },
  "&:hover": {
    transform: "translateY(-1px)",
    borderColor: theme.vars.palette.surface.teal.accent,
    backgroundColor: theme.vars.palette.surface.teal.bg,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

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

  const cityGuidePath = PAGES?.cityGuide?.path ?? "/city-guide";
  const board = result?.data;
  const matchedHub = board?.stationCode ? findCityGuideByStation(board.stationCode) : null;
  const cityGuideHref = matchedHub
    ? `${cityGuidePath}?city=${encodeURIComponent(matchedHub.id)}&station=${encodeURIComponent(board?.stationCode ?? "")}`
    : board?.stationCode
      ? `${cityGuidePath}?station=${encodeURIComponent(board.stationCode)}`
      : cityGuidePath;

  return (
    <Card
      id={SECTION.stationExplorer}
      tone={COLORS.cardTones.stationExplorer}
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
        <PrimaryButton tone={COLORS.cardTones.stationExplorer} disabled={loading} inlineFrom="md">
          {loading ? TEXT.cards.stationExplorer.exploring : TEXT.cards.stationExplorer.explore}
        </PrimaryButton>
      </Form>

      {loading ? <TrainLoader message={TEXT.cards.stationExplorer.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>
      {!loading && !result && !error && !formError ? (
        <Hint>{TEXT.cards.stationExplorer.hint}</Hint>
      ) : null}

      {board ? (
        <>
          <CityGuideCallout>
            <CalloutText>
              <LocationCityOutlinedIcon aria-hidden="true" />
              <div>
                <CalloutTitle>
                  {matchedHub
                    ? `${board?.stationCode} is part of the ${matchedHub?.name} Railway Hub (${matchedHub?.stations?.length} stations)`
                    : `Want to explore all stations around ${board?.stationName || board?.stationCode}?`}
                </CalloutTitle>
                <CalloutSub>
                  {matchedHub
                    ? `Compare every ${matchedHub?.name} terminal — platforms, metro & airport links, station mix-ups, and live direct trains.`
                    : "Open the full City Guide to compare nearby terminals, routes, and live direct trains."}
                </CalloutSub>
              </div>
            </CalloutText>
            <CalloutLink href={cityGuideHref}>
              <span>{matchedHub ? `Open ${matchedHub?.name} City Guide` : "Open City Guide"}</span>
              <ArrowForwardIcon aria-hidden="true" />
            </CalloutLink>
          </CityGuideCallout>

          <Results>
            <StationBoard key={result?.meta?.fetchedAt} board={board} />
          </Results>
        </>
      ) : null}

      <HubLinksWrap>
        <HubLinksHead>
          <HubLinksLabel>
            <LocationCityOutlinedIcon aria-hidden="true" />
            <span>Multi-station City Guides</span>
          </HubLinksLabel>
          <AllCitiesLink href={cityGuidePath}>
            <span>Open complete City Guide</span>
            <ArrowForwardIcon aria-hidden="true" />
          </AllCitiesLink>
        </HubLinksHead>
        <HubChipRow>
          {CITY_GUIDES.map((hub) => (
            <HubChip
              key={hub?.id}
              href={`${cityGuidePath}?city=${encodeURIComponent(hub?.id ?? "")}`}
            >
              <span>{hub?.name}</span>
              <span>{hub?.hubCode}</span>
            </HubChip>
          ))}
        </HubChipRow>
      </HubLinksWrap>

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
