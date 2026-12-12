import { useId } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import FormLabel from "@mui/material/FormLabel";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";

// Small label shown above a field, like the first version of the page.
export const FieldLabel = styled(FormLabel)(({ theme }) => ({
  display: "block",
  marginBottom: theme.spacing(0.5),
  fontSize: "0.8125rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
  "&.Mui-focused": { color: theme.vars.palette.text.secondary },
}));

const FieldBox = styled("div")({ minWidth: 0 });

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

// Main action button. Every button looks the same: an indigo to violet gradient, white text
// and a light border. It has an arrow after the text and a hover effect: it lifts, brightens,
// a light sheen sweeps across and the arrow moves. It fills the width, or sits at its natural
// size from the `inlineFrom` breakpoint upwards (for example "lg"), where its height matches
// the text fields next to it.
const GRADIENT = "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)";
const SHADOW = "rgba(79, 70, 229, 0.35)";

const StyledPrimaryButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "inlineFrom",
})(({ theme, inlineFrom }) => ({
  position: "relative",
  overflow: "hidden",
  width: "100%",
  padding: theme.spacing(1.5, 2.5),
  borderRadius: 12,
  border: "2px solid #c7d2fe",
  backgroundImage: GRADIENT,
  color: "#ffffff",
  fontSize: "0.9375rem",
  fontWeight: 600,
  letterSpacing: "0.01em",
  textTransform: "none",
  boxShadow: `0 4px 12px -4px ${SHADOW}`,
  transition: "transform 200ms ease, box-shadow 200ms ease, filter 200ms ease",
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "45%",
    background: "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.35), transparent)",
    transform: "translateX(-120%)",
    pointerEvents: "none",
  },
  "& .MuiButton-endIcon": { transition: "transform 200ms ease" },
  "&:hover": {
    backgroundImage: GRADIENT,
    filter: "brightness(1.08)",
    boxShadow: `0 10px 22px -8px ${SHADOW}`,
    transform: "translateY(-2px)",
  },
  "&:hover::after": { transform: "translateX(260%)", transition: "transform 650ms ease" },
  "&:hover .MuiButton-endIcon": { transform: "translateX(4px)" },
  "&:active": { transform: "translateY(0)", filter: "brightness(0.96)" },
  "&.Mui-focusVisible": {
    outline: `3px solid ${theme.vars.palette.primary.light}`,
    outlineOffset: 2,
  },
  "&.Mui-disabled": {
    backgroundImage: GRADIENT,
    color: "#ffffff",
    boxShadow: "none",
    opacity: 0.55,
  },
  ...(inlineFrom && {
    [theme.breakpoints.up(inlineFrom)]: {
      width: "auto",
      height: 42,
      paddingBlock: 0,
      paddingInline: theme.spacing(3.5),
    },
  }),
}));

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
