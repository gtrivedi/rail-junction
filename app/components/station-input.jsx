"use client";

import SearchIcon from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { searchStations } from "@/lib/stations";
import { LabeledTextField } from "./ui";

const Option = styled("span")(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.spacing(1),
}));

const StationName = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const StationCode = styled("span")({ fontWeight: 600 });

// Station box backed by the real station list. Type a code (NDLS) or a name (Delhi).
// `placeholder` and `showSearchIcon` are optional, so other cards keep their look.
export default function StationInput({
  label,
  value,
  onChange,
  placeholder = TEXT.results.codeOrName,
  showSearchIcon = false,
}) {
  return (
    <Autocomplete
      freeSolo
      size="small"
      options={searchStations(value)}
      // The list is already filtered by searchStations.
      filterOptions={(options) => options}
      inputValue={value}
      onInputChange={(_event, text) => onChange(text.toUpperCase())}
      getOptionLabel={(option) => (typeof option === "string" ? option : option.code)}
      getOptionKey={(option) => option.code}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      renderOption={({ key, ...optionProps }, station) => (
        <li key={key} {...optionProps}>
          <Option>
            <StationName>{station.name}</StationName>
            <StationCode>{station.code}</StationCode>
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
              sx: { textTransform: "uppercase" },
              ...(showSearchIcon && {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }),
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
