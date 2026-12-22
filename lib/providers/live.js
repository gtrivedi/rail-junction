// Live Indian Railways data from RailCore (https://railcore.tech).
// Their free plan covers seat availability and live running status for
// personal use. It does not include PNR status.
// The key stays in .env.local as RAILCORE_API_KEY and is never sent to the browser.

import { DEFAULT_QUOTA } from "../constants";
import { addDaysIso, todayIso } from "../dates";
import { HttpError } from "../http-error";
import { getStationName } from "../stations";
import { getTrainType } from "../trains";

const BASE_URL = "https://ir.railcore.tech/v1";

const missingKeyMessage =
  "Live railway data is not configured yet. Add the live data API key to .env.local and restart the server.";

const requestRailcore = async (path) => {
  const key = process.env.RAILCORE_API_KEY;
  if (!key) throw new HttpError(503, missingKeyMessage);

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { "X-RailCore-Key": key, Accept: "application/json" },
      cache: "no-store",
    });
  } catch {
    throw new HttpError(502, "Could not reach the railway data service. Try again.");
  }

  const body = await response.json().catch(() => null);
  if (body?.success === false || !response.ok) {
    if (body?.error?.code === "NO_TRAINS_FOUND") return null;

    const fallback =
      response.status === 401
        ? "The live railway data API key was rejected. Check your server configuration."
        : response.status === 402
          ? "This month's free request limit is used up."
          : response.status === 429
            ? "The data service is busy. Wait a minute and try again."
            : "The railway data service could not answer. Try again.";

    throw new HttpError(response.status || 502, body?.error?.message || fallback);
  }

  return body?.data ?? null;
};

// "10:25" plus 455 minutes lands on the next day, so the arrival shows "(+1)".
const arrivalDayOffset = (departureTime, durationMinutes) => {
  const [hours, minutes] = String(departureTime ?? "").split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return 0;
  return Math.floor((hours * 60 + minutes + (durationMinutes || 0)) / 1440);
};

// Short label a person can scan: "AVL 4", "RAC 5", "WL 22", "Regret".
// The raw text (for example "GNWL139/WL51") is kept separately as `detail`.
const seatLabel = (item) => {
  const text = String(item?.text ?? "").toUpperCase();
  const firstNumber = text.match(/(\d+)/)?.[1];

  switch (item?.status) {
    case "AVAILABLE":
      return firstNumber ? `AVL ${Number(firstNumber)}` : "AVL";
    case "RAC": {
      const position = text.match(/RAC\D*(\d+)/)?.[1] ?? firstNumber;
      return position ? `RAC ${Number(position)}` : "RAC";
    }
    case "WAITLIST": {
      // "GNWL139/WL51": the number after the slash is the current waiting position.
      const current = text.match(/\/\s*(?:[A-Z]*WL)?\s*(\d+)/)?.[1] ?? firstNumber;
      return current ? `WL ${Number(current)}` : "WL";
    }
    case "REGRET":
      return "Regret";
    case "NOT_AVAILABLE":
      return "N/A";
    case "TRAIN_CANCELLED":
      return "Cancelled";
    case "TRAIN_DEPARTED":
      return "Departed";
    default:
      return "Unknown";
  }
};

// Every class the train runs, even when the API gives no availability for it.
const buildClasses = (train) => {
  const summaryByClass = new Map(
    (train.availability_summary ?? []).map((item) => [item.class_code, item]),
  );
  const classCodes = new Set([...(train.classes ?? []), ...summaryByClass.keys()]);

  return [...classCodes].map((classCode) => {
    const item = summaryByClass.get(classCode) ?? { status: "UNKNOWN" };
    return {
      classCode,
      label: seatLabel(item),
      detail: item.text ?? "",
      fare: Number.isFinite(item.fare) ? item.fare : null,
    };
  });
};

// match "city" lists trains between any station of the two cities, so picking Kanpur CNB also
// finds trains that start or stop at the city's other stations. Each train carries the stations
// it actually boards and leaves at (from.code and to.code).
const getAvailability = async ({ from, to, date, quota = DEFAULT_QUOTA }) => {
  const params = new URLSearchParams({
    from,
    to,
    date,
    quota,
    match: "city",
  });
  const data = await requestRailcore(`/routes/trains?${params}`);
  if (!data) return [];

  return (data.trains ?? []).map((train) => ({
    trainNumber: train.train_number,
    trainName: train.extended_train_name || train.train_name,
    from: {
      code: train.from_station_code,
      name: train.from_station_name,
      time: train.departure_time,
      dayOffset: 0,
    },
    to: {
      code: train.to_station_code,
      name: train.to_station_name,
      time: train.arrival_time,
      dayOffset: arrivalDayOffset(train.departure_time, train.duration_minutes),
    },
    durationMinutes: train.duration_minutes ?? 0,
    distanceKm: Number.isFinite(train.distance_km) ? Math.round(train.distance_km) : null,
    runningDays: Array.isArray(train.running_days) ? train.running_days : [],
    hasPantry: typeof train.has_pantry === "boolean" ? train.has_pantry : null,
    classes: buildClasses(train),
  }));
};

const SOON_HOURS = 4;

// "2026-11-27T17:31:00+05:30" -> "17:31". The time is already in India time, so it is cut, not converted.
const clock = (isoTime) => (typeof isoTime === "string" ? isoTime.slice(11, 16) : "");

// One row of the live station board, with times as HH:MM.
// `leavesSoon` is true when the booked departure falls in the next few hours.
const toBoardTrain = (train, now) => {
  const departure = train.scheduled_departure;
  const arrival = train.scheduled_arrival;
  const stopType = train.stop_type ?? "INTERMEDIATE";
  const departureMs = Date.parse(departure);
  // A train that only arrives here has no departure delay, so use its arrival delay.
  const delay =
    stopType === "DESTINATION"
      ? (train.arrival_delay_minutes ?? train.departure_delay_minutes)
      : (train.departure_delay_minutes ?? train.arrival_delay_minutes);

  return {
    trainNumber: train.train_number,
    trainName: train.extended_train_name || train.train_name,
    from: train.source_station_name ?? "",
    to: train.destination_station_name ?? "",
    stopType,
    arrivalTime: clock(arrival),
    departureTime: clock(departure),
    delayMinutes: Number.isFinite(delay) ? delay : null,
    platform: train.platform_number ?? "",
    status: train.status ?? "UNKNOWN",
    sortTime: Date.parse(departure ?? arrival) || 0,
    leavesSoon:
      train.status !== "CANCELLED" &&
      Number.isFinite(departureMs) &&
      departureMs >= now &&
      departureMs <= now + SOON_HOURS * 60 * 60 * 1000,
  };
};

// Live board for one station: every train due in the last 2 and next 8 hours. One request.
const getStationBoard = async ({ code }) => {
  const data = await requestRailcore(`/stations/${code}/live?window_hours=8`);
  const now = Date.now();

  const trains = (data?.trains ?? [])
    .map((train) => toBoardTrain(train, now))
    .sort((a, b) => a.sortTime - b.sortTime);

  return { stationCode: code, stationName: getStationName(code), trains };
};

// The seat search only lists reserved trains, so EMU and MEMU locals come from the live board of
// the first station: the departures in the next 8 hours. A train that has already left is dropped.
// Whether it reaches the second station is checked against its timetable (see loadRoute), because
// a local often arrives after the 8-hour window has closed.
const LEFT_GRACE_MS = 5 * 60 * 1000;

const emuDepartures = (fromTrains, now, isToday = true) => {
  const departures = [];
  for (const train of fromTrains) {
    if (train.stop_type === "DESTINATION") continue;

    const name = train.extended_train_name || train.train_name;
    const type = getTrainType(train.train_number, name);
    if (type !== "emu" && type !== "passenger") continue;

    const departure = Date.parse(train.scheduled_departure);
    if (!Number.isFinite(departure)) continue;

    const delay = train.departure_delay_minutes ?? train.arrival_delay_minutes;
    const expectedDeparture = departure + (Number.isFinite(delay) ? delay : 0) * 60_000;
    if (isToday && expectedDeparture < now - LEFT_GRACE_MS) continue;

    departures.push({
      trainNumber: train.train_number,
      trainName: name,
      departureTime: clock(train.scheduled_departure),
      platform: train.platform_number ?? "",
      delayMinutes: Number.isFinite(delay) ? delay : null,
      status: train.status ?? "UNKNOWN",
      sortTime: departure,
    });
  }

  return departures.sort((a, b) => a.sortTime - b.sortTime);
};

// Minutes from the start of the train's journey to a stop's time, using the stop's journey day.
const journeyMinutes = (stop, time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return ((stop?.day ?? 1) - 1) * 1440 + hours * 60 + minutes;
};

// The train's timetable, reduced to what the search needs: its running days, and the arrival at
// `to` after boarding at `from`. Null when the train does not run `from` to `to`, and { failed: true }
// when the lookup itself failed (for example RailCore's per-minute limit), so the page can say so.
const loadRoute = async (trainNumber, from, to) => {
  try {
    const schedule = await remember(`schedule:${trainNumber}`, () =>
      requestRailcore(`/trains/${trainNumber}/schedule`),
    );
    const stops = schedule?.stops ?? [];
    const boarding = stops.findIndex((stop) => stop?.station_code === from);
    if (boarding === -1) return null;

    const boardStop = stops[boarding];
    const leaving = stops.slice(boarding + 1).find((stop) => stop?.station_code === to);
    if (!leaving?.arrival_time || !boardStop?.departure_time) return null;

    return {
      runningDays: Array.isArray(schedule?.running_days) ? schedule.running_days : [],
      arrivalTime: leaving.arrival_time,
      arrivalDayOffset: (leaving.day ?? 1) - (boardStop.day ?? 1),
      durationMinutes:
        journeyMinutes(leaving, leaving.arrival_time) -
        journeyMinutes(boardStop, boardStop.departure_time),
    };
  } catch (error) {
    console.error("Timetable lookup failed:", trainNumber, error?.message ?? "");
    return { failed: true };
  }
};

// Timetables and fares change rarely, so they are kept for a day. RailCore's Free plan allows only
// 10 requests a minute and 100 a day, so repeat searches must not ask again. Only successful
// answers are kept: a failed lookup is tried again next time.
const CACHE_MS = 24 * 60 * 60 * 1000;
const cached = new Map();

const remember = async (key, load) => {
  const hit = cached.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value;

  const value = await load();
  cached.set(key, { value, expiresAt: Date.now() + CACHE_MS });
  return value;
};

// Ordinary second-class ticket fare between the two stations. Optional: a failure here
// leaves the train list usable, so it answers null instead of throwing.
const loadUnreservedFare = async (from, to) => {
  try {
    const data = await remember(`fare:${from}:${to}`, () => {
      const params = new URLSearchParams({
        from,
        to,
        class: "II",
        train_type: "O",
        ticket_type: "J",
        adult: "1",
      });
      return requestRailcore(`/fares/unreserved?${params}`);
    });
    const fares = (data?.routes ?? []).map((route) => route.fare).filter(Number.isFinite);
    return fares.length > 0 ? { amount: Math.min(...fares) } : null;
  } catch {
    return null;
  }
};

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const WEEKDAY_LABELS = { SUN: "Sun", MON: "Mon", TUE: "Tue", WED: "Wed", THU: "Thu", FRI: "Fri", SAT: "Sat" };

// Most locals found in a search get a timetable lookup. Any beyond this (the latest departures
// in the window) are left out. With the board and the fare, one search stays within 10 requests
// a minute, which is the Free plan's limit.
const MAX_TIMETABLE_LOOKUPS = 7;

const describeRunningDays = (days) => {
  if (!Array.isArray(days) || days.length === 0) return "";
  if (days.length === 7) return "Daily";
  return WEEKDAYS.filter((day) => days.includes(day))
    .map((day) => WEEKDAY_LABELS[day])
    .join(", ");
};

// EMU and MEMU locals between two stations, plus the ordinary fare. Requests: one live board for
// the first station, the fare, and one timetable per local found (up to 12).
// Today: the trains on the live board. Another date: the same trains, kept when their timetable says
// they run that weekday. A train with no published running days is always kept.
const getEmuTrains = async ({ from, to, date }) => {
  const today = todayIso();
  const travelDate = date || today;
  const isToday = travelDate === today;
  const weekday = WEEKDAYS[new Date(`${travelDate}T00:00:00Z`).getUTCDay()];

  const [board, fare] = await Promise.all([
    requestRailcore(`/stations/${from}/live?window_hours=24`).catch(() =>
      requestRailcore(`/stations/${from}/live?window_hours=8`),
    ),
    loadUnreservedFare(from, to),
  ]);

  const candidates = emuDepartures(board?.trains ?? [], Date.now(), isToday).slice(
    0,
    MAX_TIMETABLE_LOOKUPS,
  );
  // One at a time: RailCore rejects bursts of requests, and parallel lookups were dropping trains.
  const routes = [];
  for (const train of candidates) {
    routes.push(await loadRoute(train.trainNumber, from, to));
  }

  const unchecked = routes.filter((route) => route?.failed).length;

  const trains = candidates.flatMap((train, index) => {
    const route = routes[index];
    // Not on this route, or its lookup failed: it is not listed.
    if (!route || route.failed) return [];
    if (!isToday && route.runningDays.length > 0 && !route.runningDays.includes(weekday)) return [];

    const found = {
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      departureTime: train.departureTime,
      arrivalTime: route.arrivalTime,
      arrivalDayOffset: route.arrivalDayOffset,
      durationMinutes: route.durationMinutes,
    };
    // The live board's platform and delay are for today only.
    return [
      isToday
        ? { ...found, platform: train.platform, delayMinutes: train.delayMinutes, status: train.status }
        : { ...found, platform: "", delayMinutes: null, status: "UNKNOWN", runsOn: describeRunningDays(route.runningDays) },
    ];
  });

  return {
    from: { code: from, name: getStationName(from) },
    to: { code: to, name: getStationName(to) },
    date: travelDate,
    isToday,
    fare,
    trains,
    unchecked,
  };
};

// Itemised fare for one class, from a fresh seat enquiry (one request). The page asks for
// it only when a visitor hovers a fare, so browsing results does not use the allowance.
const getFareBreakup = async ({ trainNumber, from, to, date, classCode, quota = DEFAULT_QUOTA }) => {
  const params = new URLSearchParams({
    train_number: trainNumber,
    from,
    to,
    date,
    class: classCode,
    quota,
  });
  const data = await requestRailcore(`/availability/seats?${params}`);
  const detail =
    data?.classes?.find((item) => item.class_code === classCode) ?? data?.classes?.[0];

  if (!detail || !Number.isFinite(detail.total_fare)) {
    throw new HttpError(404, "No fare breakup is available for this class.");
  }

  const split = detail.fare_breakdown;
  return {
    classCode,
    totalFare: detail.total_fare,
    fare: detail.fare ?? null,
    cateringCharge: detail.catering_charge ?? null,
    // Null when the railway gave no split; the page then shows only fare and catering.
    breakdown: split
      ? {
          baseFare: split.base_fare ?? null,
          reservationCharge: split.reservation_charge ?? null,
          superfastCharge: split.superfast_charge ?? null,
          tatkalCharge: split.tatkal_charge ?? null,
          dynamicFare: split.dynamic_fare ?? null,
          fuelCharge: split.fuel_charge ?? null,
          otherCharge: split.other_charge ?? null,
          gst: split.gst ?? null,
          cateringCharge: split.catering_charge ?? null,
          concession: split.concession ?? null,
          rounding: split.rounding ?? 0,
        }
      : null,
  };
};

// Whole minutes from one ISO time to another, or null when either is missing or invalid.
const minutesBetween = (fromIso, toIso) => {
  const from = Date.parse(fromIso);
  const to = Date.parse(toIso);
  return Number.isFinite(from) && Number.isFinite(to) ? Math.round((to - from) / 60_000) : null;
};

// Clock time in IST, and how many days after the journey start date it falls.
const clockInIst = (iso, journeyDate) => {
  if (!iso) return { time: "—", dayOffset: 0 };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { time: "—", dayOffset: 0 };

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(date);
  const dayOffset = Math.round(
    (Date.parse(`${day}T00:00:00Z`) - Date.parse(`${journeyDate}T00:00:00Z`)) /
      86_400_000,
  );

  return { time, dayOffset: Number.isFinite(dayOffset) ? Math.max(0, dayOffset) : 0 };
};

const getLiveStatus = async ({ trainNumber, startDate }) => {
  const data = await requestRailcore(
    `/trains/${trainNumber}/live?${new URLSearchParams({ date: startDate })}`,
  );
  if (!data) {
    throw new HttpError(404, "No running status was found for this train and date.");
  }

  const journeyDate = data.journey_date || startDate;
  // The last station the train crossed can be one it runs through without stopping,
  // so that station stays in the list even though other passing stations are dropped.
  const currentCode = data.current_station_code;
  const stopping = (data.stations ?? []).filter(
    (stop) =>
      stop.station_code === currentCode ||
      (stop.is_stopping !== false && stop.stop_type !== "PASSING"),
  );

  const stops = stopping.map((stop) => {
    const isOrigin = stop.stop_type === "ORIGIN";
    const expectedRaw = isOrigin ? stop.etd : stop.eta;
    const scheduledRaw = isOrigin ? stop.scheduled_departure : stop.scheduled_arrival;
    const expected = clockInIst(expectedRaw || scheduledRaw, journeyDate);
    const scheduled = clockInIst(scheduledRaw, journeyDate);
    // Only known when the API really gave an expected time, so "on time" is never a guess.
    const delayMinutes = expectedRaw ? minutesBetween(scheduledRaw, expectedRaw) : null;

    // RailCore's current station is the last one the train passed, so mark it CURRENT
    // even though it has already departed.
    let status = "UPCOMING";
    if (stop.station_code === data.current_station_code) {
      status = "CURRENT";
    } else if (stop.has_departed || stop.travelled) {
      status = "DEPARTED";
    }

    return {
      code: stop.station_code,
      name: stop.station_name,
      scheduledTime: scheduled.time,
      scheduledDayOffset: scheduled.dayOffset,
      expectedTime: expected.time,
      expectedDayOffset: expected.dayOffset,
      delayMinutes,
      status,
      // Absent at a station the train runs through, and wherever the feed names none.
      platform: String(stop.platform_number ?? "").trim(),
    };
  });

  let phase = "RUNNING";
  if (data.status === "NOT_STARTED" || data.status === "SCHEDULED") phase = "NOT_STARTED";
  if (data.status === "COMPLETED" || data.status === "ARRIVED") phase = "COMPLETED";

  return {
    trainNumber: data.train_number,
    trainName: data.train_name,
    startDate: journeyDate,
    phase,
    delayMinutes: data.delay_minutes ?? 0,
    message: data.status_text || "Live status received.",
    stops,
  };
};

// Used only for trains missing from the built-in list. Costs one request, so the app
// calls it once per complete train number, never while typing.
const searchTrains = async ({ query }) => {
  const params = new URLSearchParams({ q: query, limit: "5" });
  const data = await requestRailcore(`/trains/search?${params}`);

  return (data?.results ?? []).map((train) => ({
    number: train.train_number,
    // RailCore's display name can already start with the number ("14118 - Kalindi Express").
    name: String(train.display_name || train.train_name || "").replace(/^\d{4,5}\s*-\s*/, ""),
    from: train.source_station_code ?? "",
    to: train.destination_station_code ?? "",
  }));
};

// Stations the train stops at, in journey order. Used so a coach position can be shown
// for one station. A failure here still leaves the coach list usable.
const loadStops = async (trainNumber) => {
  try {
    const schedule = await requestRailcore(`/trains/${trainNumber}/stops`);
    return (schedule?.stops ?? [])
      .map((stop) => ({
        code: stop.station_code,
        name: stop.station_name,
        sequence: stop.sequence ?? 0,
      }))
      .sort((a, b) => a.sequence - b.sequence);
  } catch {
    return [];
  }
};

// When the stop list is missing, the first station, each reversal and the last station
// are enough to turn the rake around in the right places.
const fallbackStops = (data, reversalStations) => {
  const raw = [
    data.source_station,
    ...reversalStations,
    data.destination_station,
  ].filter((station) => station?.code);

  const seen = new Set();
  return raw.flatMap((station, index) => {
    if (seen.has(station.code)) return [];
    seen.add(station.code);
    return [{ code: station.code, name: station.name, sequence: index + 1 }];
  });
};

// Coaches in order from the engine at the train's first station, plus every stop.
const getCoachPosition = async ({ trainNumber }) => {
  const data = await requestRailcore(`/trains/${trainNumber}/coach-position`);
  if (!data) {
    throw new HttpError(404, `No coach position was found for train ${trainNumber}.`);
  }

  const reversalStations = (data.reversal_stations ?? []).map((station) => ({
    code: station.station_code,
    name: station.station_name,
  }));
  const loadedStops = await loadStops(trainNumber);

  return {
    trainNumber: data.train_number,
    trainName: data.train_name,
    rakeType: data.rake_type ?? "",
    hasLocomotive: data.has_locomotive !== false,
    pushPull: data.push_pull === true,
    totalCoaches: data.total_coaches ?? 0,
    summary: (data.class_summary ?? []).map((item) => ({
      classCode: item.class_code,
      className: item.class_name,
      type: item.coach_type,
      coaches: item.coaches,
    })),
    reversalStations,
    stops: loadedStops.length > 0 ? loadedStops : fallbackStops(data, reversalStations),
    coaches: (data.coach_position ?? []).map((slot) => ({
      sequence: slot.sequence,
      name: slot.coach_name,
      classCode: slot.class_code,
      className: slot.class_name,
      type: slot.coach_type,
      isLocomotive: slot.is_locomotive === true,
    })),
  };
};

const getPnrStatus = async (pnr) => {
  const data = await requestRailcore(`/pnr/${encodeURIComponent(pnr)}`);
  if (!data) {
    throw new HttpError(404, "No PNR record found. Verify the 10-digit PNR number and try again.");
  }

  const fromCode = data.boarding_station?.code ?? data.source_station?.code ?? data.from_station_code ?? "";
  const toCode = data.destination_station?.code ?? data.reservation_upto?.code ?? data.to_station_code ?? "";
  const boardingCode = data.boarding_point?.code ?? data.boarding_station?.code ?? fromCode;

  const passengers = Array.isArray(data.passengers)
    ? data.passengers.map((p, index) => ({
        number: p?.number ?? p?.passenger_number ?? index + 1,
        bookingStatus: p?.booking_status ?? p?.bookingStatus ?? "—",
        currentStatus: p?.current_status ?? p?.currentStatus ?? "—",
        coach: p?.coach ?? p?.coach_position ?? "",
        berth: p?.berth ?? p?.berth_number ?? "",
        berthType: p?.berth_type ?? "",
      }))
    : [];

  return {
    pnr,
    trainNumber: String(data.train_number ?? data.trainNumber ?? ""),
    trainName: data.train_name ?? data.trainName ?? "",
    journeyDate: data.date_of_journey ?? data.journey_date ?? data.doj ?? "",
    classCode: data.journey_class ?? data.class_code ?? data.classCode ?? "",
    quota: data.quota ?? DEFAULT_QUOTA,
    chartPrepared: data.chart_prepared === true || data.chart_status === "Chart Prepared",
    fare: Number.isFinite(Number(data.ticket_fare ?? data.fare))
      ? Number(data.ticket_fare ?? data.fare)
      : null,
    from: {
      code: fromCode,
      name: data.source_station?.name ?? data.boarding_station?.name ?? getStationName(fromCode),
      time: data.departure_time ?? data.boarding_station?.departure_time ?? "",
      dayOffset: Number(data.departure_day_offset ?? 0),
    },
    boarding: boardingCode
      ? {
          code: boardingCode,
          name: data.boarding_point?.name ?? getStationName(boardingCode),
        }
      : null,
    to: {
      code: toCode,
      name: data.destination_station?.name ?? data.reservation_upto?.name ?? getStationName(toCode),
      time: data.arrival_time ?? data.destination_station?.arrival_time ?? "",
      dayOffset: Number(data.arrival_day_offset ?? 0),
    },
    passengers,
  };
};

// Same-train alternate confirmed seat finder: checks up to 3 wider station pairs on the same
// train (origin -> destination, origin -> to, from -> destination) and returns the first pair
// whose class status is AVAILABLE. Uses the route search, which already includes a class
// summary, because the dedicated seat endpoint needs a separate API-key permission.
const getAlternateSeat = async ({
  trainNumber,
  from,
  to,
  date,
  classCode,
  classes,
  quota = DEFAULT_QUOTA,
}) => {
  const requestedClasses = Array.isArray(classes) && classes.length > 0
    ? classes
    : classCode
      ? [classCode]
      : [];
  const multiMode = Array.isArray(classes) && classes.length > 0;

  const schedule = await remember(`schedule:${trainNumber}`, () =>
    requestRailcore(`/trains/${trainNumber}/schedule`),
  );
  const stops = Array.isArray(schedule?.stops) ? schedule.stops : [];
  if (stops.length < 2) {
    return multiMode
      ? { byClass: {} }
      : { found: false, reason: "Schedule unavailable for this train." };
  }

  const boardIdx = stops.findIndex((s) => s?.station_code === from);
  const deboardIdx = stops.findIndex((s, i) => i > boardIdx && s?.station_code === to);
  if (boardIdx === -1 || deboardIdx === -1) {
    return multiMode
      ? { byClass: {} }
      : { found: false, reason: "Stations not found on this train's timetable." };
  }

  const originStop = stops[0];
  const boardStop = stops[boardIdx];
  const deboardStop = stops[deboardIdx];
  const destStop = stops[stops.length - 1];

  const stopInfo = (stop, timeField) => ({
    code: stop?.station_code ?? "",
    name: stop?.station_name || getStationName(stop?.station_code ?? ""),
    time: stop?.[timeField] || stop?.departure_time || stop?.arrival_time || "",
  });

  const pairs = [];
  if (originStop.station_code !== from || destStop.station_code !== to) {
    pairs.push([originStop, destStop]);
  }
  if (originStop.station_code !== from) {
    pairs.push([originStop, deboardStop]);
  }
  if (destStop.station_code !== to) {
    pairs.push([boardStop, destStop]);
  }

  // The search date is the boarding date. A wider pair that starts on an earlier
  // journey day has to be queried on that earlier date.
  const boardDay = boardStop?.day ?? 1;
  const remaining = new Set(requestedClasses);
  const foundByClass = {};
  const errors = [];

  for (const [bookFromStop, bookUptoStop] of pairs) {
    if (remaining.size === 0) break;
    try {
      const queryDate = addDaysIso(date, (bookFromStop?.day ?? 1) - boardDay);
      const cacheKey = `routes:${bookFromStop.station_code}:${bookUptoStop.station_code}:${queryDate}:${quota}`;
      const data = await remember(cacheKey, () => {
        const params = new URLSearchParams({
          from: bookFromStop.station_code,
          to: bookUptoStop.station_code,
          date: queryDate,
          quota,
        });
        return requestRailcore(`/routes/trains?${params}`);
      });
      const train = (data?.trains ?? []).find(
        (item) => String(item?.train_number) === String(trainNumber),
      );
      for (const summary of train?.availability_summary ?? []) {
        const code = summary?.class_code;
        if (!code || !remaining.has(code)) continue;
        if (summary?.status === "AVAILABLE") {
          foundByClass[code] = {
            found: true,
            trainNumber,
            trainName: schedule?.train_name ?? "",
            classCode: code,
            date: queryDate,
            status: summary.status,
            detail: seatLabel(summary),
            fare: Number.isFinite(summary.fare) ? summary.fare : null,
            bookFrom: stopInfo(bookFromStop, "departure_time"),
            boarding: stopInfo(boardStop, "departure_time"),
            deboarding: stopInfo(deboardStop, "arrival_time"),
            bookUpto: stopInfo(bookUptoStop, "arrival_time"),
          };
          remaining.delete(code);
        }
      }
    } catch (error) {
      // Keep trying the other pairs, but remember why each one failed.
      errors.push(error);
    }
  }

  if (multiMode) {
    const byClass = {};
    for (const code of requestedClasses) {
      byClass[code] = foundByClass[code] ?? { found: false };
    }
    return { byClass };
  }

  if (foundByClass[classCode]) {
    return foundByClass[classCode];
  }

  // Every lookup failed (bad API key scope, rate limit, outage): report that instead of "no seat".
  if (errors.length > 0 && errors.length === pairs.length) {
    throw errors[0];
  }

  return {
    found: false,
    reason: "No confirmed alternate seat found on wider stations of this train for this date.",
  };
};

const searchStationsLive = async (query, limit = 15) => {
  const clean = String(query ?? "").trim();
  if (clean.length < 2) return [];

  const safeLimit = Math.min(Math.max(Number(limit) || 15, 1), 25);
  const cacheKey = `stations:${clean.toLowerCase()}:${safeLimit}`;

  return remember(cacheKey, async () => {
    const params = new URLSearchParams({ q: clean, limit: String(safeLimit) });
    const data = await requestRailcore(`/stations/search?${params}`);
    const results = Array.isArray(data?.results) ? data.results : [];

    const mapped = results.map((item) => ({
      code: String(item?.station_code ?? "").toUpperCase(),
      name: item?.display_name || item?.station_name || "",
      stationName: item?.station_name || "",
      city: item?.city || "",
      state: item?.state || "",
      isMajor: item?.is_major === true,
    }));

    const upper = clean.toUpperCase();
    mapped.sort((a, b) => {
      const aExact = a.code === upper ? 0 : 1;
      const bExact = b.code === upper ? 0 : 1;
      return aExact - bExact;
    });

    return mapped;
  });
};

export const liveProvider = {
  source: "live",
  getAvailability,
  getAlternateSeat,
  getFareBreakup,
  getStationBoard,
  getEmuTrains,
  getPnrStatus,
  getLiveStatus,
  searchTrains,
  searchStations: searchStationsLive,
  getCoachPosition,
};
