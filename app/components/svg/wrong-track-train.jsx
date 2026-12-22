"use client";

import { keyframes, styled } from "@mui/material/styles";

const chugBackAndForth = keyframes`
  0%, 100% { transform: translateX(0px); }
  45%      { transform: translateX(22px); }
  55%      { transform: translateX(22px); }
`;

const blinkRed = keyframes`
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.35; }
`;

const puff = keyframes`
  0%   { transform: translate(0, 0) scale(0.7); opacity: 0.75; }
  100% { transform: translate(-18px, -16px) scale(1.4); opacity: 0; }
`;

const SvgWrap = styled("svg")({
  display: "block",
  width: "100%",
  maxWidth: 340,
  height: "auto",
  margin: "0 auto",
  "& .rj-404-train": {
    animation: `${chugBackAndForth} 3.2s ease-in-out infinite`,
  },
  "& .rj-404-signal": {
    animation: `${blinkRed} 1.3s ease-in-out infinite`,
  },
  "& .rj-404-puff-1": {
    animation: `${puff} 1.8s ease-out infinite`,
  },
  "& .rj-404-puff-2": {
    animation: `${puff} 1.8s ease-out 0.9s infinite`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .rj-404-train, & .rj-404-signal, & .rj-404-puff-1, & .rj-404-puff-2": {
      animation: "none",
    },
  },
});

// Animated SVG showing an express train rolling onto a dead-end 404 track with a blinking red signal.
export function WrongTrackTrain() {
  return (
    <SvgWrap viewBox="0 0 340 130" fill="none" role="img" aria-label="Train on a dead-end 404 track">
      {/* Main track continuing right (faded) */}
      <line x1="16" y1="104" x2="324" y2="104" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      {/* Sleepers */}
      {[28, 52, 76, 100, 124, 148, 172, 196, 220, 244, 268, 292].map((x) => (
        <rect key={x} x={x} y="102" width="8" height="6" rx="1.5" fill="#94a3b8" />
      ))}

      {/* Dead-end bumper stop on the right */}
      <rect x="278" y="76" width="8" height="28" rx="2" fill="#dc2626" />
      <rect x="270" y="80" width="22" height="7" rx="2" fill="#ef4444" />
      <rect x="270" y="90" width="22" height="5" rx="1.5" fill="#f87171" />

      {/* Red signal post */}
      <rect x="304" y="42" width="5" height="62" rx="2" fill="#475569" />
      <rect x="296" y="28" width="21" height="30" rx="6" fill="#1e293b" />
      <circle className="rj-404-signal" cx="306.5" cy="38" r="5" fill="#ef4444" />
      <circle cx="306.5" cy="50" r="4" fill="#334155" />

      {/* 404 sign board */}
      <rect x="196" y="30" width="54" height="24" rx="6" fill="#eef2ff" stroke="#4338ca" strokeWidth="2" />
      <text
        x="223"
        y="46"
        textAnchor="middle"
        fill="#4338ca"
        fontSize="13"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        404
      </text>
      <line x1="223" y1="54" x2="223" y2="102" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 3" />

      {/* Animated Express Train rolling toward the dead-end */}
      <g className="rj-404-train">
        {/* Smoke puffs */}
        <circle className="rj-404-puff-1" cx="122" cy="48" r="6" fill="#cbd5e1" />
        <circle className="rj-404-puff-2" cx="110" cy="42" r="8" fill="#e2e8f0" />

        {/* Coach */}
        <rect x="36" y="64" width="66" height="32" rx="7" fill="#ffffff" stroke="#4338ca" strokeWidth="2.2" />
        <rect x="44" y="71" width="12" height="9" rx="2" fill="#0ea5e9" />
        <rect x="62" y="71" width="12" height="9" rx="2" fill="#0ea5e9" />
        <rect x="80" y="71" width="12" height="9" rx="2" fill="#0ea5e9" />
        <rect x="38" y="84" width="62" height="4" fill="#f97316" />

        {/* Coupler */}
        <rect x="102" y="83" width="8" height="4" rx="1" fill="#475569" />

        {/* Engine */}
        <path
          d="M110 64h50c8 0 15 6 17 14l3 10c1 4-2 8-6 8h-64V64Z"
          fill="#4338ca"
        />
        <rect x="118" y="56" width="10" height="8" rx="2" fill="#312e81" />
        <rect x="118" y="71" width="14" height="10" rx="2.5" fill="#bae6fd" />
        <path d="M140 71h18c4 0 7 3 8 7l1 3h-27V71Z" fill="#38bdf8" />
        <rect x="110" y="85" width="66" height="4" fill="#f97316" />
        {/* Headlight */}
        <circle cx="174" cy="87" r="3" fill="#fde047" />

        {/* Wheels */}
        {[52, 86, 124, 158].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="99" r="6" fill="#1e293b" />
            <circle cx={cx} cy="99" r="2.2" fill="#cbd5e1" />
          </g>
        ))}
      </g>
    </SvgWrap>
  );
}
