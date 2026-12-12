import Typography from "@mui/material/Typography";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";

const BODY = "#1b1e25";
const EDGE = "rgba(255, 255, 255, 0.22)";
const METAL = "#9aa3b2";
const WAGON_COLORS = ["#8c3b2a", "#b0762a", "#3f6a5a"];

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

// The side rod follows the pin on the big wheels: one trip around a small circle per turn.
const crank = keyframes`
  0% { transform: translate(6px, 0); }
  25% { transform: translate(0, 6px); }
  50% { transform: translate(-6px, 0); }
  75% { transform: translate(0, -6px); }
  100% { transform: translate(6px, 0); }
`;

const bob = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-1px); }
`;

// Sleepers slide backwards so the track looks like it is rushing past.
const sleepers = keyframes`
  to { stroke-dashoffset: 16; }
`;

const puff = keyframes`
  0% { transform: translate(0, 0) scale(0.5); opacity: 0.75; }
  100% { transform: translate(-46px, -34px) scale(1.9); opacity: 0; }
`;

const Wrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(1.5),
  padding: theme.spacing(2.5, 0),
}));

const Scene = styled("svg")({
  width: "100%",
  maxWidth: 460,
  height: "auto",
  overflow: "visible",
  "& .train": { animation: `${bob} 0.3s ease-in-out infinite alternate` },
  "& .spin-big, & .spin-small": { animationName: spin, animationDuration: "1.1s", animationTimingFunction: "linear", animationIterationCount: "infinite" },
  "& .spin-small": { animationDuration: "0.5s" },
  "& .rod": { animation: `${crank} 1.1s ease-in-out infinite` },
  "& .ties": { animation: `${sleepers} 0.4s linear infinite` },
  "& .puff": { animation: `${puff} 2.1s ease-out infinite`, opacity: 0 },
  "& .puff-2": { animationDelay: "0.7s" },
  "& .puff-3": { animationDelay: "1.4s" },
  "@media (prefers-reduced-motion: reduce)": {
    "& .train, & .spin-big, & .spin-small, & .rod, & .ties": { animation: "none" },
    "& .puff": { display: "none" },
  },
});

const Wheel = ({ cx, cy, r, size }) => (
  <g className={size === "big" ? "spin-big" : "spin-small"} style={{ transformOrigin: `${cx}px ${cy}px` }}>
    <circle cx={cx} cy={cy} r={r} fill={BODY} stroke={METAL} strokeWidth="2" />
    <line x1={cx - r + 2} y1={cy} x2={cx + r - 2} y2={cy} stroke={METAL} strokeWidth="1.5" />
    <line x1={cx} y1={cy - r + 2} x2={cx} y2={cy + r - 2} stroke={METAL} strokeWidth="1.5" />
    <circle cx={cx} cy={cy} r="2.5" fill={METAL} />
  </g>
);

const Puff = ({ className }) => (
  <circle
    className={`puff ${className}`}
    cx="419"
    cy="22"
    r="7"
    fill="#aab2c0"
    style={{ transformOrigin: "419px 22px" }}
  />
);

const BoxWagon = ({ x, color }) => (
  <g>
    <rect x={x} y="48" width="64" height="34" rx="3" fill={color} stroke={EDGE} />
    <rect x={x - 2} y="45" width="68" height="4" rx="1.5" fill={BODY} />
    {[16, 32, 48].map((offset) => (
      <line key={offset} x1={x + offset} y1="50" x2={x + offset} y2="80" stroke="rgba(0, 0, 0, 0.28)" />
    ))}
    <rect x={x + 22} y="54" width="20" height="26" rx="1.5" fill="rgba(0, 0, 0, 0.22)" stroke="rgba(0, 0, 0, 0.4)" />
    <rect x={x} y="82" width="64" height="4" fill={BODY} />
    <Wheel cx={x + 14} cy={89} r={7} size="small" />
    <Wheel cx={x + 50} cy={89} r={7} size="small" />
  </g>
);

// Shown while a lookup is running: an old black coal engine pulls a coal tender and three box wagons.
// Wheels turn, smoke puffs from the chimney and the track rushes by. Motion is turned off for
// users who ask for less motion.
export default function TrainLoader({ message = "Fetching live data…" }) {
  return (
    <Wrapper role="status" aria-live="polite">
      <Scene viewBox="0 0 460 106" aria-hidden="true">
        <line className="ties" x1="0" y1="101" x2="460" y2="101" stroke={METAL} strokeOpacity="0.45" strokeWidth="4" strokeDasharray="6 10" />
        <line x1="0" y1="96" x2="460" y2="96" stroke={METAL} strokeOpacity="0.8" strokeWidth="2" />

        <Puff className="puff-1" />
        <Puff className="puff-2" />
        <Puff className="puff-3" />

        <g className="train">
          {WAGON_COLORS.map((color, index) => (
            <BoxWagon key={color} x={4 + index * 70} color={color} />
          ))}
          {/* Couplings between the wagons and the tender */}
          <line x1="68" y1="80" x2="74" y2="80" stroke={METAL} strokeWidth="2" />
          <line x1="138" y1="80" x2="144" y2="80" stroke={METAL} strokeWidth="2" />
          <line x1="208" y1="80" x2="216" y2="80" stroke={METAL} strokeWidth="2" />

          {/* Coal tender */}
          <rect x="216" y="52" width="54" height="30" rx="2" fill={BODY} stroke={EDGE} />
          <path d="M220 52 L226 44 L234 48 L242 41 L250 47 L258 43 L266 52 Z" fill="#2f343f" stroke={EDGE} />
          <rect x="216" y="82" width="54" height="4" fill={BODY} stroke={EDGE} />
          <Wheel cx={230} cy={89} r={7} size="small" />
          <Wheel cx={256} cy={89} r={7} size="small" />

          {/* Cab */}
          <rect x="270" y="38" width="38" height="44" fill={BODY} stroke={EDGE} />
          <rect x="266" y="32" width="46" height="6" rx="2" fill={BODY} stroke={EDGE} />
          <rect x="278" y="45" width="20" height="14" rx="2" fill="#f2c14e" fillOpacity="0.85" />

          {/* Boiler, chimney and domes */}
          <rect x="308" y="48" width="112" height="32" rx="14" fill={BODY} stroke={EDGE} />
          <rect x="420" y="50" width="16" height="28" rx="3" fill={BODY} stroke={EDGE} />
          {[336, 362, 388].map((bandX) => (
            <line key={bandX} x1={bandX} y1="49" x2={bandX} y2="79" stroke={EDGE} />
          ))}
          <path d="M410 49 L413 30 L425 30 L428 49 Z" fill={BODY} stroke={EDGE} />
          <rect x="408" y="26" width="22" height="5" rx="2" fill={BODY} stroke={EDGE} />
          <rect x="344" y="38" width="18" height="12" rx="7" fill="#c8963e" />
          <rect x="320" y="41" width="12" height="9" rx="5" fill="#c8963e" />

          {/* Frame, headlamp and cowcatcher */}
          <rect x="268" y="78" width="172" height="8" fill={BODY} stroke={EDGE} />
          <circle cx="438" cy="60" r="4" fill="#ffd66b" />
          <path d="M438 82 L456 96 L438 96 Z" fill="#c0392b" />

          {/* Wheels and side rod */}
          <Wheel cx={296} cy={89} r={7} size="small" />
          <Wheel cx={412} cy={88} r={8} size="small" />
          <Wheel cx={335} cy={81} r={15} size="big" />
          <Wheel cx={375} cy={81} r={15} size="big" />
          <g className="rod">
            <rect x="335" y="79" width="40" height="4" rx="2" fill="#cfd5df" />
            <circle cx="335" cy="81" r="3" fill="#cfd5df" />
            <circle cx="375" cy="81" r="3" fill="#cfd5df" />
          </g>
        </g>
      </Scene>
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Wrapper>
  );
}
