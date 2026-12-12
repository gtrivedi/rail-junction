"use client";

import SearchIcon from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { fixStationCode, getStationName } from "@/lib/stations";
import { searchTrains } from "@/lib/trains";
import TrainBadge from "./train-badge";
import { LabeledTextField } from "./ui";
import { useTrainByNumber } from "./use-train-by-number";

const Option = styled("span")(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const Details = styled("span")({ minWidth: 0, flex: 1 });

const Ellipsis = styled("span")({
  display: "block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const RouteText = styled(Ellipsis)(({ theme }) => ({
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
}));

const Capitalised = styled("span")({ textTransform: "capitalize" });
const Code = styled("span")({ fontWeight: 600 });

// "Mumbai Central MMCT → New Delhi NDLS". Station names in the list are in capitals.
function Route({ from, to }) {
  if (!from || !to) return null;

  // Newer station codes are not in the built-in list, so only the code can be shown.
  const stop = (code) => {
    const name = getStationName(code);
    return (
      <>
        {name === code ? null : <Capitalised>{name.toLowerCase()} </Capitalised>}
        <Code>{fixStationCode(code)}</Code>
      </>
    );
  };

  return (
    <RouteText>
      {stop(from)} → {stop(to)}
    </RouteText>
  );
}

// Train box backed by the real train list. Type a number (12951) or a name (Rajdhani).
// Picking a suggestion fills the box as "12951 - Train name".
// `placeholder` and `showSearchIcon` are optional, so other cards keep their look.
export default function TrainInput({
  label,
  value,
  onChange,
  placeholder = TEXT.results.typeTrain,
  showSearchIcon = false,
}) {
  const localMatches = searchTrains(value);
  // A complete number missing from the built-in list is looked up once on RailCore.
  const remote = useTrainByNumber(value);
  const options = remote.train ? [remote.train] : localMatches;
  const isLookingUp = localMatches.length === 0 && Boolean(remote.number) && remote.loading;

  return (
    <Autocomplete
      freeSolo
      size="small"
      options={options}
      // The list is already filtered by searchTrains.
      filterOptions={(items) => items}
      inputValue={value}
      onInputChange={(_event, text) => onChange(text)}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : `${option.number} - ${option.name}`
      }
      getOptionKey={(option) => option.number}
      isOptionEqualToValue={(option, selected) => option.number === selected.number}
      loading={isLookingUp}
      loadingText={`Looking up train ${remote.number}…`}
      renderOption={({ key, ...optionProps }, train) => (
        <li key={key} {...optionProps}>
          <Option>
            <TrainBadge number={train.number} name={train.name} />
            <Details>
              <Ellipsis>{train.name}</Ellipsis>
              <Route from={train.from} to={train.to} />
            </Details>
          </Option>
        </li>
      )}
      renderInput={(params) => (
        <LabeledTextField
          {...params}
          label={label}
          placeholder={placeholder}
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps?.input,
              ...(showSearchIcon && {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }),
            },
            htmlInput: { ...params.slotProps?.htmlInput, maxLength: 80, spellCheck: false },
          }}
        />
      )}
    />
  );
}
