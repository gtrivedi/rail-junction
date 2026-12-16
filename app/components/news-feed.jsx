"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { SECTION } from "@/lib/sections";

const Section = styled("section")(({ theme }) => ({
  scrollMarginTop: theme.spacing(3),
  marginTop: theme.spacing(5),
  padding: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
  borderRadius: 16,
  backgroundColor: theme.vars.palette.surface.rose.bg,
  [theme.breakpoints.up("sm")]: {
    marginTop: theme.spacing(6),
    padding: theme.spacing(3),
  },
}));

const HeaderRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: theme.spacing(2),
  },
}));

const HeaderText = styled("div")({ minWidth: 0 });

const Heading = styled(Typography)({ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.5 });

const Note = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.25),
  color: theme.vars.palette.text.secondary,
}));

const Arrows = styled("div")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  flexShrink: 0,
  alignSelf: "flex-end",
  [theme.breakpoints.up("sm")]: { alignSelf: "flex-start" },
}));

const ArrowButton = styled(IconButton)(({ theme }) => ({
  width: 40,
  height: 40,
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.surface.rose.accent,
  "&:hover": { backgroundColor: theme.vars.palette.background.paper },
  "&.Mui-disabled": { opacity: 0.4 },
}));

// A row that scrolls sideways and snaps to each card. The scrollbar is hidden: people swipe,
// drag or use the arrows. Cards are partly cut off at the edge, which shows there is more.
const Track = styled("ul")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  margin: 0,
  marginTop: theme.spacing(2.5),
  padding: theme.spacing(0.5, 0.5, 1),
  listStyle: "none",
  overflowX: "auto",
  overscrollBehaviorX: "contain",
  scrollSnapType: "x mandatory",
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  "&::-webkit-scrollbar": { display: "none" },
}));

const Slide = styled("li")({
  flex: "0 0 min(300px, 82%)",
  minWidth: 0,
  scrollSnapAlign: "start",
});

const StoryLink = styled("a")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  height: "100%",
  padding: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
  borderRadius: 12,
  backgroundColor: theme.vars.palette.background.paper,
  color: "inherit",
  textDecoration: "none",
  transition: "border-color 150ms ease, box-shadow 150ms ease",
  "&:hover": {
    borderColor: theme.vars.palette.surface.rose.accent,
    boxShadow: "0 6px 16px -8px rgba(225, 29, 72, 0.35)",
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.surface.rose.accent}`,
    outlineOffset: 2,
  },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
}));

const Source = styled("span")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  fontSize: "0.8125rem",
  fontWeight: 700,
  letterSpacing: "0.02em",
  color: theme.vars.palette.surface.rose.accent,
  "& svg": { fontSize: 16, flexShrink: 0, color: theme.vars.palette.text.secondary },
}));

// Headlines can be long, so they stop after four lines.
const Headline = styled("span")({
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 4,
  overflow: "hidden",
  fontSize: "1rem",
  fontWeight: 600,
  lineHeight: 1.45,
});

const Age = styled("span")(({ theme }) => ({
  marginTop: "auto",
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
}));

const EDGE_GAP = 4;

// Ten top Indian Railways stories for today in a swipeable row. The stories arrive with the page
// HTML, so the headlines and links are there for a crawler that does not run the carousel script.
export default function NewsFeed({ stories = [] }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  // Arrows switch off at the ends of the row.
  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      atStart: track.scrollLeft <= EDGE_GAP,
      atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - EDGE_GAP,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges, stories]);

  // Moves by about one screenful of cards, without animation for people who prefer less motion.
  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const hasStories = stories?.length > 0;

  return (
    <Section id={SECTION.news} aria-labelledby="news-heading">
      <HeaderRow>
        <HeaderText>
          <Heading component="h2" id="news-heading">
            {TEXT.news.heading}
          </Heading>
          <Note variant="body2">{TEXT.news.note}</Note>
        </HeaderText>

        {hasStories ? (
          <Arrows>
            <ArrowButton
              aria-label={TEXT.news.previous}
              aria-controls="news-track"
              disabled={edges.atStart}
              onClick={() => scrollByPage(-1)}
            >
              <ChevronLeftIcon />
            </ArrowButton>
            <ArrowButton
              aria-label={TEXT.news.next}
              aria-controls="news-track"
              disabled={edges.atEnd}
              onClick={() => scrollByPage(1)}
            >
              <ChevronRightIcon />
            </ArrowButton>
          </Arrows>
        ) : null}
      </HeaderRow>

      {stories?.length === 0 ? <Note variant="body2">{TEXT.news.empty}</Note> : null}

      {hasStories ? (
        <Track id="news-track" ref={trackRef} onScroll={updateEdges}>
          {stories.map((story) => (
            <Slide key={story?.url}>
              <StoryLink
                href={story?.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${story?.title}. ${story?.source}. ${TEXT.news.newTab}.`}
              >
                <Source>
                  <span>{story?.source}</span>
                  <OpenInNewIcon aria-hidden="true" />
                </Source>
                <Headline>{story?.title}</Headline>
                <Age>{story?.age}</Age>
              </StoryLink>
            </Slide>
          ))}
        </Track>
      ) : null}
    </Section>
  );
}
