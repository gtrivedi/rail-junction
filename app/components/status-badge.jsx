import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import { toneFromLabel } from "@/lib/format";

const Pill = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  height: 26,
  borderRadius: 8,
  fontSize: "0.8125rem",
  fontWeight: 500,
  backgroundColor: theme.vars.palette.tone[tone].bg,
  color: theme.vars.palette.tone[tone].fg,
  "& .MuiChip-label": { paddingInline: theme.spacing(1) },
}));

const Prefix = styled("b")(({ theme }) => ({ marginRight: theme.spacing(0.75) }));

// Coloured pill: green = available/confirmed, amber = RAC, orange = waiting list, red = not available.
export default function StatusBadge({ label, prefix }) {
  const tone = toneFromLabel(label);
  return (
    <Pill
      tone={tone}
      label={
        <>
          {prefix ? <Prefix>{prefix}</Prefix> : null}
          {label}
        </>
      }
    />
  );
}
