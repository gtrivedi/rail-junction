import { useId } from "react";
import { keyframes } from "@emotion/react";
import { styled } from "@mui/material/styles";

const bob = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-1px); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const sleepers = keyframes`
  to { stroke-dashoffset: -14; }
`;

// Smoke drifts up and back as the engine pulls to the left.
const puff = keyframes`
  0% { transform: translate(0, 0) scale(0.45); opacity: 0.8; }
  100% { transform: translate(14px, -13px) scale(1.9); opacity: 0; }
`;

const Scene = styled("svg")({
  display: "block",
  width: 244,
  maxWidth: "100%",
  height: "auto",
  height: "auto",
  overflow: "visible",
  flexShrink: 0,
  filter: "drop-shadow(0 2px 4px rgba(15, 23, 42, 0.14))",
  "& .train": { animation: `${bob} 0.35s ease-in-out infinite alternate` },
  "& .wheel": { animation: `${spin} 0.85s linear infinite` },
  "& .ties": { animation: `${sleepers} 0.45s linear infinite` },
  "& .puff": { animation: `${puff} 1.8s ease-out infinite`, opacity: 0 },
  "& .puff-2": { animationDelay: "0.6s" },
  "& .puff-3": { animationDelay: "1.2s" },
  "@media (prefers-reduced-motion: reduce)": {
    "& .train, & .wheel, & .ties": { animation: "none" },
    "& .puff": { display: "none" },
  },
});

function Wheel({ cx, cy, r = 6 }) {
  return (
    <g className="wheel" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r={r} fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1={cx - r + 2} y1={cy} x2={cx + r - 2} y2={cy} stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={cx} y1={cy - r + 2} x2={cx} y2={cy + r - 2} stroke="#94a3b8" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="1.6" fill="#e2e8f0" />
    </g>
  );
}

// High-detail coal engine pulling a heritage boxcar painted with "Free to check".
export default function FreeBadge({ label }) {
  const uid = useId().replace(/:/g, "");
  const boilerId = `${uid}-boiler`;
  const boxId = `${uid}-box`;
  const brassId = `${uid}-brass`;

  return (
    <span role="img" aria-label={label}>
      <Scene viewBox="0 0 252 58" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={boilerId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={boxId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="55%" stopColor="#065f46" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
          <linearGradient id={brassId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Track sleepers and steel rail */}
        <line
          className="ties"
          x1="4"
          y1="54.5"
          x2="248"
          y2="54.5"
          stroke="#94a3b8"
          strokeOpacity="0.55"
          strokeWidth="2.5"
          strokeDasharray="5 9"
        />
        <line x1="4" y1="52" x2="248" y2="52" stroke="#64748b" strokeWidth="1.5" />

        <g className="train">
          {/* Layered smoke puffs */}
          <circle className="puff" cx="25" cy="6" r="2.6" fill="#94a3b8" style={{ transformOrigin: "25px 6px" }} />
          <circle className="puff puff-2" cx="25" cy="6" r="2.6" fill="#cbd5e1" style={{ transformOrigin: "25px 6px" }} />
          <circle className="puff puff-3" cx="25" cy="6" r="2.6" fill="#94a3b8" style={{ transformOrigin: "25px 6px" }} />

          {/* Cowcatcher and warm headlamp */}
          <path d="M14 40 L4 50 L16 50 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="0.6" />
          <circle cx="13" cy="24" r="3" fill="#fef08a" stroke="#f59e0b" strokeWidth="0.8" />

          {/* Chimney and brass steam dome */}
          <path d="M21 18 L22.5 7 L28.5 7 L30 18 Z" fill={`url(#${boilerId})`} stroke="#475569" strokeWidth="0.6" />
          <rect x="20" y="5" width="11" height="2.8" rx="1.2" fill="#0f172a" stroke="#64748b" strokeWidth="0.5" />
          <rect x="42" y="12" width="10" height="7" rx="4" fill={`url(#${brassId})`} />

          {/* Boiler with metallic bands */}
          <rect x="14" y="18" width="50" height="19" rx="8" fill={`url(#${boilerId})`} stroke="#475569" strokeWidth="0.7" />
          <line x1="34" y1="18.5" x2="34" y2="36.5" stroke="#64748b" strokeOpacity="0.55" strokeWidth="0.8" />
          <line x1="50" y1="18.5" x2="50" y2="36.5" stroke="#64748b" strokeOpacity="0.55" strokeWidth="0.8" />

          {/* Cab with roof overhang and lit window */}
          <rect x="61" y="7" width="32" height="3.8" rx="1.5" fill="#0f172a" stroke="#64748b" strokeWidth="0.6" />
          <rect x="63" y="10.5" width="28" height="26.5" rx="1.5" fill={`url(#${boilerId})`} stroke="#475569" strokeWidth="0.7" />
          <rect x="68" y="14.5" width="16" height="10" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="0.8" />

          {/* Engine frame, wheels and side rod */}
          <rect x="13" y="36" width="80" height="4.5" rx="1" fill="#0f172a" />
          <Wheel cx={25} cy={45.5} r={5.5} />
          <Wheel cx={49} cy={44.5} r={6.5} />
          <Wheel cx={77} cy={44.5} r={6.5} />
          <rect x="49" y="43.5" width="28" height="2" rx="1" fill="#cbd5e1" />

          {/* Heavy coupling bar joining engine to boxcar */}
          <rect x="93" y="36.5" width="12" height="3" rx="1" fill="#64748b" />
          <circle cx="99" cy="38" r="1.5" fill="#cbd5e1" />

          {/* Heritage emerald boxcar: roof, panelled body, gold trim and crisp label */}
          <rect x="103" y="8" width="142" height="4.5" rx="1.5" fill="#0f172a" stroke="#64748b" strokeWidth="0.6" />
          <rect x="105" y="12.5" width="138" height="24" rx="2" fill={`url(#${boxId})`} stroke="#34d399" strokeOpacity="0.45" strokeWidth="0.8" />
          <line x1="115" y1="13" x2="115" y2="36" stroke="rgba(0,0,0,0.22)" />
          <line x1="233" y1="13" x2="233" y2="36" stroke="rgba(0,0,0,0.22)" />
          <line x1="106" y1="33.5" x2="242" y2="33.5" stroke="#fbbf24" strokeOpacity="0.7" strokeWidth="1" />

          {/* Small green check emblem + "Free to check" text */}
          <circle cx="127" cy="23.5" r="5.5" fill="#10b981" />
          <path
            d="M124.2 23.5 L126.1 25.4 L129.9 21.6"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="137"
            y="27"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.01em"
            fontFamily="inherit"
          >
            {label}
          </text>

          {/* Boxcar underframe and wheels */}
          <rect x="105" y="36.5" width="138" height="4" rx="1" fill="#0f172a" />
          <Wheel cx={126} cy={45.5} r={5.5} />
          <Wheel cx={222} cy={45.5} r={5.5} />
        </g>
      </Scene>
    </span>
  );
}
