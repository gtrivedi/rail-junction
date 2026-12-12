import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import { getTrainType, TRAIN_TYPES } from "@/lib/trains";

const Pill = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  height: 22,
  borderRadius: 6,
  fontSize: "0.8125rem",
  fontWeight: 600,
  backgroundColor: theme.vars.palette.tone[tone].bg,
  color: theme.vars.palette.tone[tone].fg,
  "& .MuiChip-label": { paddingInline: theme.spacing(0.75) },
}));

const TypeName = styled("span")(({ theme }) => ({
  marginLeft: theme.spacing(0.5),
  fontWeight: 500,
  opacity: 0.8,
}));

// Train number in a pill whose colour shows the type: premium, superfast, mail, express, passenger, EMU.
export default function TrainBadge({ number, name }) {
  const type = getTrainType(number, name);
  const typeLabel = TRAIN_TYPES[type];

  return (
    <Pill
      tone={type}
      title={typeLabel || "Train"}
      label={
        <>
          #{number}
          {typeLabel ? <TypeName>· {typeLabel}</TypeName> : null}
        </>
      }
    />
  );
}
