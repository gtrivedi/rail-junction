import { useId } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TextField from "@mui/material/TextField";
import { FieldBox, FieldLabel, StyledPrimaryButton, forwardAllBut } from "./styles/ui.styles";
import { IndiaFlag, SidebarToggleIcon, TrainLogoMark } from "./svg";

export { FieldLabel, forwardAllBut, IndiaFlag, SidebarToggleIcon, TrainLogoMark };

// A Material UI text field with its label above. Pass `id` when a parent (such as
// Autocomplete) already created one, so the label points at the right input.
export function LabeledTextField({ label, id, ...fieldProps }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldBox>
      <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>
      <TextField id={fieldId} size="small" fullWidth hiddenLabel {...fieldProps} />
    </FieldBox>
  );
}

export function PrimaryButton(props) {
  return (
    <StyledPrimaryButton
      variant="contained"
      disableElevation
      type="submit"
      endIcon={<ArrowForwardIcon />}
      {...props}
    />
  );
}
