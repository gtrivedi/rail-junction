import rawTrains from "./data/trains.json";

// Real train list from DataMeet (open data): [{ number, name, type }].
export const TRAINS = rawTrains;

const trainsByNumber = new Map(TRAINS.map((train) => [train.number, train]));

// The train in the built-in list with this number, or undefined for newer trains.
export const getKnownTrain = (number) => trainsByNumber.get(String(number ?? ""));

export const TRAIN_TYPES = {
  premium: "Premium",
  superfast: "Superfast",
  mail: "Mail",
  express: "Express",
  passenger: "Passenger",
  emu: "EMU",
  other: "",
};

// DataMeet's own type codes mapped to the groups shown in the app.
const DATASET_TYPES = {
  Raj: "premium",
  Shtb: "premium",
  JShtb: "premium",
  Drnt: "premium",
  GR: "premium",
  SF: "superfast",
  SKr: "superfast",
  Mail: "mail",
  Exp: "express",
  Pass: "passenger",
  Toy: "passenger",
  DEMU: "emu",
  MEMU: "emu",
  Klkt: "emu",
  Hyd: "emu",
  Del: "emu",
};

const PREMIUM_NAME =
  /vande bharat|rajdhani|shatabdi|duronto|tejas|humsafar|garib ?rath|gatimaan/i;

// Used for trains missing from the list (new trains) or without a type code.
// Looks at the name first, then at the number series Indian Railways uses.
const guessTypeFromNameAndNumber = (number, name) => {
  const text = String(name ?? "");
  if (PREMIUM_NAME.test(text)) return "premium";
  if (/\b(memu|demu|emu)\b/i.test(text)) return "emu";
  if (/passenger|\bpass\b/i.test(text)) return "passenger";
  if (/\bmail\b/i.test(text)) return "mail";
  if (/\bsf\b|super ?fast/i.test(text)) return "superfast";

  const series = String(number ?? "");
  if (series.startsWith("12") || /^2\d{4}$/.test(series)) return "superfast";
  if (/^5\d{4}$/.test(series)) return "passenger";
  if (/^[3469]\d{4}$/.test(series) || /^7\d{4}$/.test(series)) return "emu";
  if (/express|\bexp\b/i.test(text) || /^1\d{4}$/.test(series)) return "express";
  return "other";
};

export const getTrainType = (number, name) => {
  const known = trainsByNumber.get(String(number ?? ""));
  return (
    DATASET_TYPES[known?.type] ?? guessTypeFromNameAndNumber(number, name ?? known?.name)
  );
};

// "12951 - Mumbai Rajdhani" or just "12951" -> "12951". Empty when there is no valid number.
export const extractTrainNumber = (text) =>
  String(text ?? "").trim().match(/^(\d{4,5})(?!\d)/)?.[1] ?? "";

// Matches by number prefix when the text starts with digits, otherwise by words in the name.
export const searchTrains = (query, limit = 8) => {
  const text = String(query ?? "").trim().toLowerCase();
  if (!text) return [];

  const leadingDigits = text.match(/^\d+/)?.[0];
  if (leadingDigits) {
    return TRAINS.filter((train) => train.number.startsWith(leadingDigits)).slice(0, limit);
  }
  if (text.length < 2) return [];

  const words = text.split(/\s+/);
  const nameMatches = TRAINS.filter((train) => {
    const name = train.name.toLowerCase();
    return words.every((word) => name.includes(word));
  });

  // Names that start with what was typed come first.
  const startsWithText = nameMatches.filter((train) => train.name.toLowerCase().startsWith(text));
  const others = nameMatches.filter((train) => !train.name.toLowerCase().startsWith(text));
  return [...startsWithText, ...others].slice(0, limit);
};
