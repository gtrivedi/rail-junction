// Groups the trains on a live station board for the Station explorer tiles.
// `trains` must already be sorted by time, as the board route returns them.
export const summarizeBoard = (trains) => {
  const list = trains ?? [];
  const departing = list.filter((train) => train?.departureTime);

  return {
    all: list,
    starting: list.filter((train) => train?.stopType === "ORIGIN"),
    ending: list.filter((train) => train?.stopType === "DESTINATION"),
    passing: list.filter((train) => train?.stopType === "INTERMEDIATE"),
    leavingSoon: list.filter((train) => train?.leavesSoon),
    firstOut: departing[0],
    lastOut: departing[departing.length - 1],
  };
};
