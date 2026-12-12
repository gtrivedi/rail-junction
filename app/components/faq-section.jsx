import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { FAQ } from "@/lib/faq";
import { SECTION } from "@/lib/sections";

const Section = styled("section")(({ theme }) => ({
  scrollMarginTop: theme.spacing(3),
  marginTop: theme.spacing(6),
  padding: theme.spacing(3),
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  borderRadius: 16,
  backgroundColor: theme.vars.palette.surface.teal.bg,
}));

const Heading = styled(Typography)({ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.5 });

// One column on phones, two on wide screens.
const Questions = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.5, 4),
  marginTop: theme.spacing(2.5),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
}));

// The arrow is the same one the buttons use, in the section's teal accent.
const ARROW_SIZE = 20;

const Question = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  fontSize: "1.125rem",
  fontWeight: 600,
  lineHeight: 1.5,
}));

const Arrow = styled(ArrowForwardIcon)(({ theme }) => ({
  flexShrink: 0,
  marginTop: 3,
  fontSize: ARROW_SIZE,
  color: theme.vars.palette.surface.teal.accent,
}));

// Indented by the arrow and its gap, so the answer lines up under the question text.
const Answer = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  paddingLeft: `calc(${ARROW_SIZE}px + ${theme.spacing(1)})`,
  color: theme.vars.palette.text.secondary,
}));

// The question list, shared with the tool pages. Answers are always open.
export function FaqList({ items }) {
  return (
    <Questions>
      {items.map(({ question, answer }) => (
        <div key={question}>
          <Question component="h3">
            <Arrow aria-hidden="true" />
            <span>{question}</span>
          </Question>
          <Answer variant="body2">{answer}</Answer>
        </div>
      ))}
    </Questions>
  );
}

// Plain answers to common questions. The same text is sent to search engines as structured data.
export default function FaqSection() {
  return (
    <Section id={SECTION.faq} aria-labelledby="faq-heading">
      <Heading component="h2" id="faq-heading">
        {TEXT.nav.faq}
      </Heading>
      <FaqList items={FAQ} />
    </Section>
  );
}
