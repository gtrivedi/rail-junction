"use client";

import { useEffect, useState } from "react";
import MyLocationOutlinedIcon from "@mui/icons-material/MyLocationOutlined";
import SearchIcon from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import { styled } from "@mui/material/styles";
import { API_ROUTES, buildApiUrl } from "@/lib/config";
import { TEXT } from "@/lib/constants";
import { apiFetch } from "@/lib/human-client";
import { findNearestStations } from "@/lib/station-coords";
import { searchFallbackStations } from "@/lib/stations";
import { LabeledTextField } from "./ui";

const NEAR_ME_OPTION = { code: "__NEAR_ME__", name: "Stations near me", isNearMe: true };
const DEBOUNCE_MS = 350;
const clientCache = new Map();

const Option = styled("span")(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
}));

const StationText = styled("span")({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
});

const StationName = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontWeight: 600,
});

const StationSub = styled("span")(({ theme }) => ({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: "0.74rem",
  color: theme.vars.palette.text.secondary,
}));

const StationMeta = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  flexShrink: 0,
}));

const DistanceTag = styled("span")(({ theme }) => ({
  fontSize: "0.75rem",
  fontWeight: 600,
  color: theme.vars.palette.surface.teal.accent,
}));

const StationCode = styled("span")({ fontWeight: 700 });

const NearMeRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  width: "100%",
  padding: theme.spacing(0.5, 0),
}));

const NearMeIconBadge = styled("span")(({ theme }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 38,
  height: 38,
  flexShrink: 0,
  borderRadius: 10,
  backgroundColor: theme.vars.palette.surface.indigo.bg,
  color: theme.vars.palette.primary.main,
  "& svg": { fontSize: 20 },
}));

const NearMeTitle = styled("div")(({ theme }) => ({
  fontSize: "0.9375rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
  lineHeight: 1.25,
}));

const NearMeSub = styled("div")(({ theme }) => ({
  fontSize: "0.78rem",
  color: theme.vars.palette.text.secondary,
  marginTop: 2,
}));

// Live station autocomplete backed by /api/stations (with local fallback + on-device "Stations near me").
export default function StationInput({
  label,
  value,
  onChange,
  placeholder = TEXT.results.codeOrName,
  showSearchIcon = false,
}) {
  const [nearby, setNearby] = useState([]);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const [open, setOpen] = useState(false);
  const [remoteState, setRemoteState] = useState({ query: "", items: [], loading: false });

  const typed = String(value ?? "").trim();
  const cacheKey = typed.toLowerCase();
  const cachedItems = typed.length >= 2 ? clientCache.get(cacheKey) : null;

  useEffect(() => {
    if (typed.length < 2 || clientCache.has(cacheKey)) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setRemoteState({ query: cacheKey, items: [], loading: true });
      try {
        const res = await apiFetch(buildApiUrl(API_ROUTES.stations, { q: typed, limit: 15 }), {
          signal: controller.signal,
        });
        const body = await res?.json?.().catch(() => null);
        if (controller.signal.aborted) return;

        if (res?.ok && Array.isArray(body?.data) && body.data.length > 0) {
          clientCache.set(cacheKey, body.data);
          setRemoteState({ query: cacheKey, items: body.data, loading: false });
        } else {
          setRemoteState({ query: cacheKey, items: searchFallbackStations(typed), loading: false });
        }
      } catch (err) {
        if (err?.name !== "AbortError") {
          setRemoteState({ query: cacheKey, items: searchFallbackStations(typed), loading: false });
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [typed, cacheKey]);

  const searching = typed.length >= 2 && !cachedItems && remoteState?.query === cacheKey && remoteState?.loading;
  const remoteResults =
    typed.length < 2
      ? []
      : cachedItems ?? (remoteState?.query === cacheKey ? remoteState?.items ?? [] : []);

  const options =
    typed.length >= 2
      ? remoteResults
      : [NEAR_ME_OPTION, ...nearby];

  const requestNearbyStations = () => {
    if (locating) return;
    if (typeof navigator === "undefined" || !navigator?.geolocation) {
      setLocError("Location is not supported by this browser.");
      return;
    }

    setLocating(true);
    setLocError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos?.coords?.latitude;
        const lng = pos?.coords?.longitude;
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          setNearby(findNearestStations(lat, lng, 6));
          setOpen(true);
        } else {
          setLocError("Could not read your coordinates.");
        }
        setLocating(false);
      },
      () => {
        setLocError("Location permission denied — type a station name or code.");
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  };

  return (
    <Autocomplete
      freeSolo
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      loading={searching}
      loadingText="Searching stations…"
      noOptionsText={typed.length < 2 ? "Type at least 2 characters" : "No matching stations"}
      size="small"
      options={options}
      filterOptions={(opts) => opts}
      inputValue={value}
      onInputChange={(_event, text, reason) => {
        if (text === NEAR_ME_OPTION.code) return;
        if (reason === "input") setOpen(true);
        onChange?.(String(text ?? "").toUpperCase());
      }}
      onChange={(event, selected) => {
        if (selected?.isNearMe) {
          event?.preventDefault?.();
          requestNearbyStations();
          return;
        }
        if (selected && typeof selected === "object" && selected?.code) {
          onChange?.(selected.code);
          setOpen(false);
        }
      }}
      getOptionLabel={(option) => {
        if (typeof option === "string") return option === NEAR_ME_OPTION.code ? "" : option;
        if (option?.isNearMe) return "";
        return option?.code ?? "";
      }}
      getOptionKey={(option) => option?.code ?? String(option)}
      isOptionEqualToValue={(option, selected) => option?.code === selected?.code}
      renderOption={({ key, ...optionProps }, station) => {
        if (station?.isNearMe) {
          return (
            <li
              key={key}
              {...optionProps}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                requestNearbyStations();
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                requestNearbyStations();
              }}
            >
              <NearMeRow>
                <NearMeIconBadge aria-hidden="true">
                  {locating ? <CircularProgress size={18} /> : <MyLocationOutlinedIcon />}
                </NearMeIconBadge>
                <div>
                  <NearMeTitle>
                    {locating ? "Finding stations near you…" : "Stations near me"}
                  </NearMeTitle>
                  <NearMeSub>
                    {locError || "Your location stays on this device"}
                  </NearMeSub>
                </div>
              </NearMeRow>
            </li>
          );
        }

        const locationLine = [station?.city, station?.state].filter(Boolean).join(", ");

        return (
          <li key={key} {...optionProps}>
            <Option>
              <StationText>
                <StationName>{station?.name}</StationName>
                {locationLine ? <StationSub>{locationLine}</StationSub> : null}
              </StationText>
              <StationMeta>
                {Number.isFinite(station?.distanceKm) ? (
                  <DistanceTag>{station.distanceKm} km</DistanceTag>
                ) : null}
                <StationCode>{station?.code}</StationCode>
              </StationMeta>
            </Option>
          </li>
        );
      }}
      renderInput={(params) => (
        <LabeledTextField
          {...params}
          label={label}
          placeholder={placeholder}
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps?.input,
              sx: { textTransform: "uppercase" },
              ...(showSearchIcon && {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }),
              endAdornment: (
                <>
                  {searching ? <CircularProgress color="inherit" size={16} /> : null}
                  {params.slotProps?.input?.endAdornment}
                </>
              ),
            },
            htmlInput: {
              ...params.slotProps?.htmlInput,
              maxLength: 40,
              autoCapitalize: "characters",
              spellCheck: false,
            },
          }}
        />
      )}
    />
  );
}
