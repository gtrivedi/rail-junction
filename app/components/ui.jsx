import { useId } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import FormLabel from "@mui/material/FormLabel";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";

// Shared styled() option helper to stop custom styling props from leaking onto DOM nodes.
export const forwardAllBut = (...names) => ({
  shouldForwardProp: (prop) => !names.includes(prop),
});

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

const StyledPrimaryButton = styled(Button, forwardAllBut("inlineFrom"))(({ theme, inlineFrom }) => ({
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

// Small crisp Indian tricolour flag (18x12) with Ashoka Chakra.
export function IndiaFlag() {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      aria-label="India"
      role="img"
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        borderRadius: 2,
        boxShadow: "0 0 0 0.5px rgba(15, 23, 42, 0.18)",
        flexShrink: 0,
      }}
    >
      <rect width="18" height="4" fill="#FF9933" />
      <rect y="4" width="18" height="4" fill="#FFFFFF" />
      <rect y="8" width="18" height="4" fill="#138808" />
      <circle cx="9" cy="6" r="1.45" fill="none" stroke="#000080" strokeWidth="0.45" />
      <circle cx="9" cy="6" r="0.35" fill="#000080" />
    </svg>
  );
}

// Train front icon whose headlights and warm glow beams switch on when its parent brand is hovered.
export function TrainLogoMark({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <path
        d="M12 2C8 2 4 2.5 4 6v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2.23l2-2H14l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4ZM6 11V7h5v4H6Zm7 0V7h5v4h-5Z"
        fill="currentColor"
      />
      {/* Headlight glow halos (visible on hover) */}
      <circle className="rj-train-beam" cx="8" cy="15.5" r="3.4" fill="#fde047" opacity="0" />
      <circle className="rj-train-beam" cx="16" cy="15.5" r="3.4" fill="#fde047" opacity="0" />
      {/* Headlight lenses */}
      <circle className="rj-train-lamp" cx="8" cy="15.5" r="1.35" fill="#312e81" />
      <circle className="rj-train-lamp" cx="16" cy="15.5" r="1.35" fill="#312e81" />
    </svg>
  );
}

