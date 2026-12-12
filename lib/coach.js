const AC_CLASSES = new Set(["1A", "2A", "3A", "3E", "EA", "EV", "EC", "CC"]);
const SLEEPER_CLASSES = new Set(["SL", "FC"]);

// Groups a coach so each kind gets one colour: engine, AC, sleeper, seater, general,
// pantry, or other (luggage, power car, parcel van).
export const getCoachGroup = ({ isLocomotive, type, classCode }) => {
  if (isLocomotive || classCode === "LOCO") return "loco";
  if (type === "PANTRY") return "pantry";
  if (type === "UNRESERVED") return "general";
  if (type === "RESERVED") {
    if (AC_CLASSES.has(classCode)) return "ac";
    if (SLEEPER_CLASSES.has(classCode)) return "sleeper";
    if (classCode === "2S") return "seater";
  }
  return "other";
};

// The published list has the engine at the front, which is how the train leaves its first
// station. At a reversal the engine is moved to the other end, so from that station on the
// coaches are the other way round. A later reversal turns them back.
const orderFromOtherEnd = (coaches) => {
  const firstIsEngine = coaches[0]?.isLocomotive === true;
  const lastIsEngine = coaches.length > 1 && coaches.at(-1)?.isLocomotive === true;

  // A push-pull train already has an engine at each end. The other engine becomes the front.
  if (firstIsEngine && lastIsEngine) {
    return [coaches.at(-1), ...coaches.slice(1, -1).reverse(), coaches[0]];
  }

  // One engine: it is detached and attached at the other end. The coaches stay coupled.
  if (firstIsEngine) {
    return [coaches[0], ...coaches.slice(1).reverse()];
  }

  return [...coaches].reverse();
};

// Coach order as the train leaves `stationCode`, counted from the engine at that station.
export const coachOrderAtStation = ({ coaches, stops, reversalStations, stationCode }) => {
  const list = coaches ?? [];
  const ordered = [...(stops ?? [])].sort(
    (a, b) => (a?.sequence ?? 0) - (b?.sequence ?? 0),
  );
  const index = ordered.findIndex((stop) => stop?.code === stationCode);
  const reversalCodes = new Set((reversalStations ?? []).map((station) => station?.code));

  if (index <= 0) {
    return {
      coaches: list,
      reversed: false,
      engineChangesHere: reversalCodes.has(stationCode),
    };
  }

  const selectedSequence = ordered[index]?.sequence ?? index;
  const flips = ordered.filter((stop, stopIndex) => {
    const sequence = stop?.sequence ?? stopIndex;
    return sequence <= selectedSequence && reversalCodes.has(stop?.code);
  }).length;

  const reversed = flips % 2 === 1;
  return {
    coaches: reversed ? orderFromOtherEnd(list) : list,
    reversed,
    engineChangesHere: reversalCodes.has(stationCode),
  };
};
