import MuiAlert from "@mui/material/Alert";
import MuiCard from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import TrainBadge from "./train-badge";

// Each card has its own very light tint.
const Panel = styled(MuiCard, {
  shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => ({
  height: "100%",
  overflow: "visible",
  scrollMarginTop: theme.spacing(3),
  borderRadius: 16,
  padding: theme.spacing(2.5),
  backgroundImage: "none",
  backgroundColor: theme.vars.palette.surface[tone].bg,
  borderColor: theme.vars.palette.surface[tone].border,
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.06)",
}));

const Title = styled(Typography)({ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.5 });

const Description = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.25),
  color: theme.vars.palette.text.secondary,
}));

const Body = styled("div")(({ theme }) => ({ marginTop: theme.spacing(2) }));

const Note = styled(Typography)(({ theme }) => ({
  display: "block",
  marginTop: theme.spacing(1.5),
  color: theme.vars.palette.text.secondary,
}));

const ErrorAlert = styled(MuiAlert)(({ theme }) => ({ marginTop: theme.spacing(1.5) }));

const HeaderRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.spacing(1),
}));

const HeaderName = styled("p")({ margin: 0, fontWeight: 600 });

// Train name on the left, coloured number badge on the right. Used above each result.
export function TrainHeader({ number, name }) {
  return (
    <HeaderRow>
      <HeaderName>{name}</HeaderName>
      <TrainBadge number={number} name={name} />
    </HeaderRow>
  );
}

// Title row: heading on the left, optional `action` (such as a badge) on the right.
const TitleRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing(1, 2),
}));

const TitleBlock = styled("div")({ flex: "1 1 auto", minWidth: 0 });

// Keeps the action on the right edge, even when it wraps onto its own line.
const ActionSlot = styled("div")({ marginLeft: "auto" });

// Rounded panel used for each of the tools. `tone` picks its tint: indigo, amber,
// emerald, sky or violet.
export default function Card({ id, title, description, tone = "indigo", action, children }) {
  return (
    <Panel component="section" variant="outlined" id={id} tone={tone}>
      <TitleRow>
        <TitleBlock>
          <Title component="h2">{title}</Title>
          <Description variant="body2">{description}</Description>
        </TitleBlock>
        {action ? <ActionSlot>{action}</ActionSlot> : null}
      </TitleRow>
      <Body>{children}</Body>
    </Panel>
  );
}

export function ErrorMessage({ children }) {
  if (!children) return null;
  return (
    <ErrorAlert severity="error" icon={false}>
      {children}
    </ErrorAlert>
  );
}

export function Hint({ children }) {
  return <Note variant="caption">{children}</Note>;
}

// "Updated at 14:05" line shown under results.
export function UpdatedAt({ isoTime }) {
  if (!isoTime) return null;
  const time = new Date(isoTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <Note variant="caption">
      {TEXT.results.updatedAt} {time}
    </Note>
  );
}
