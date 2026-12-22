"use client";

import { useId } from "react";
import { keyframes, styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";

const cloudDrift = keyframes`
  0%, 100% { transform: translateX(0px); }
  50% { transform: translateX(10px); }
`;

const trainCruise = keyframes`
  0% { transform: translateX(-60px); }
  100% { transform: translateX(360px); }
`;

const ArtFrame = styled("div")({
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  "& svg": {
    display: "block",
    width: "100%",
    height: "100%",
  },
  "& .rj-cloud": {
    animation: `${cloudDrift} 9s ease-in-out infinite`,
  },
  "& .rj-cloud-slow": {
    animation: `${cloudDrift} 13s ease-in-out infinite reverse`,
  },
  "& .rj-city-train": {
    animation: `${trainCruise} 8.5s linear infinite`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .rj-cloud, & .rj-cloud-slow, & .rj-city-train": {
      animation: "none",
    },
  },
});

export const CITY_LANDMARK_LABELS = {
  delhi: "India Gate & New Delhi Hub",
  mumbai: "Gateway of India & CSMT",
  kolkata: "Howrah Bridge & Hooghly",
  chennai: "Chennai Central Clock Tower",
  bengaluru: "Vidhana Soudha & Garden City",
  hyderabad: "Charminar & Twin Cities",
  lucknow: "Charbagh Palace & Imambara",
  pune: "Shaniwar Wada & Sahyadri",
  ahmedabad: "Sabarmati Riverfront & Bridge",
  kanpur: "Kanpur Central & Ganga Bridge",
};

const renderLandmark = (cityId, palette) => {
  const s = palette.silhouette;
  const a = palette.accent;
  const w = palette.water;

  switch (cityId) {
    case "delhi":
      return (
        <>
          {/* Qutub Minar left + skyline */}
          <polygon points="48,142 54,68 62,68 68,142" fill={a} opacity="0.65" />
          <rect x="46" y="100" width="24" height="3" fill={s} opacity="0.6" />
          <rect x="49" y="84" width="18" height="3" fill={s} opacity="0.6" />
          {/* India Gate central monument */}
          <rect x="116" y="64" width="88" height="12" rx="2" fill={s} />
          <rect x="122" y="76" width="76" height="66" fill={s} />
          <path d="M140,142 L140,104 A20,20 0 0,1 180,104 L180,142 Z" fill={palette.skyBottom} />
          <rect x="128" y="84" width="64" height="5" fill={a} />
          {/* Lotus Temple right */}
          <path d="M236,142 Q254,96 272,142 Z" fill={a} opacity="0.78" />
          <path d="M248,142 Q264,104 280,142 Z" fill={s} opacity="0.82" />
          <path d="M226,142 Q242,108 258,142 Z" fill={s} opacity="0.7" />
        </>
      );

    case "mumbai":
      return (
        <>
          {/* Sea Link cable-stayed bridge left */}
          <polygon points="56,138 64,62 72,138" fill={a} opacity="0.8" />
          <line x1="64" y1="70" x2="18" y2="132" stroke={a} strokeWidth="1.5" opacity="0.65" />
          <line x1="64" y1="70" x2="36" y2="132" stroke={a} strokeWidth="1.5" opacity="0.65" />
          <line x1="64" y1="70" x2="96" y2="132" stroke={a} strokeWidth="1.5" opacity="0.65" />
          <line x1="64" y1="70" x2="112" y2="132" stroke={a} strokeWidth="1.5" opacity="0.65" />
          {/* Gateway of India center */}
          <rect x="124" y="78" width="72" height="56" fill={s} />
          <path d="M144,134 L144,104 A16,16 0 0,1 176,104 L176,134 Z" fill={palette.skyBottom} />
          <circle cx="128" cy="76" r="6" fill={s} />
          <circle cx="192" cy="76" r="6" fill={s} />
          <path d="M142,78 Q160,54 178,78 Z" fill={a} />
          {/* CSMT Gothic dome right */}
          <rect x="228" y="96" width="58" height="38" fill={a} opacity="0.85" />
          <path d="M242,96 Q257,62 272,96 Z" fill={s} />
          <line x1="257" y1="54" x2="257" y2="66" stroke={s} strokeWidth="2.5" />
          {/* Arabian Sea */}
          <rect x="0" y="134" width="320" height="22" fill={w} opacity="0.55" />
        </>
      );

    case "kolkata":
      return (
        <>
          {/* Iconic Howrah Bridge cantilevered steel arches */}
          <rect x="74" y="54" width="12" height="80" fill={s} />
          <rect x="234" y="54" width="12" height="80" fill={s} />
          <path d="M20,126 Q48,88 80,58 Q160,118 240,58 Q272,88 300,126" fill="none" stroke={s} strokeWidth="4" />
          <path d="M80,58 Q160,36 240,58" fill="none" stroke={a} strokeWidth="3" />
          <line x1="16" y1="126" x2="304" y2="126" stroke={s} strokeWidth="5" />
          {[104, 124, 144, 164, 184, 204, 224].map((x) => (
            <line key={x} x1={x} y1="74" x2={x} y2="126" stroke={a} strokeWidth="1.8" opacity="0.8" />
          ))}
          {/* Hooghly River */}
          <rect x="0" y="132" width="320" height="24" fill={w} opacity="0.52" />
          <path d="M110,144 Q130,140 150,144 T190,144" fill="none" stroke={COLORS.common.white} strokeWidth="1.5" opacity="0.6" />
        </>
      );

    case "chennai":
      return (
        <>
          {/* Chennai Central Heritage Clock Tower & Domes */}
          <rect x="64" y="96" width="192" height="44" fill={a} />
          <rect x="142" y="52" width="36" height="88" fill={s} />
          <path d="M142,52 L160,32 L178,52 Z" fill={a} />
          <circle cx="160" cy="72" r="8" fill={COLORS.common.white} opacity="0.92" />
          <circle cx="160" cy="72" r="2" fill={s} />
          <path d="M76,96 Q90,74 104,96 Z" fill={s} />
          <path d="M216,96 Q230,74 244,96 Z" fill={s} />
          {[84, 108, 126, 194, 212, 236].map((x) => (
            <rect key={x} x={x} y="108" width="10" height="18" rx="5" fill={palette.skyBottom} opacity="0.7" />
          ))}
          {/* Coastal palms */}
          <path d="M34,140 Q38,112 32,96" fill="none" stroke={s} strokeWidth="3" />
          <path d="M32,96 Q20,92 14,100 M32,96 Q44,90 50,98 M32,96 Q34,82 26,80" fill="none" stroke={s} strokeWidth="2.2" />
          <rect x="0" y="138" width="320" height="18" fill={w} opacity="0.45" />
        </>
      );

    case "bengaluru":
      return (
        <>
          {/* Vidhana Soudha grand dome + colonnade */}
          <rect x="52" y="94" width="216" height="46" fill={s} />
          <path d="M126,94 Q160,42 194,94 Z" fill={a} />
          <circle cx="160" cy="48" r="5" fill={s} />
          <path d="M68,94 Q82,74 96,94 Z" fill={a} />
          <path d="M224,94 Q238,74 252,94 Z" fill={a} />
          {[70, 92, 114, 136, 158, 180, 202, 224, 246].map((x) => (
            <rect key={x} x={x} y="104" width="6" height="30" fill={palette.skyBottom} opacity="0.72" />
          ))}
          {/* Garden City canopy */}
          <circle cx="28" cy="130" r="18" fill={a} opacity="0.85" />
          <circle cx="292" cy="128" r="20" fill={a} opacity="0.85" />
        </>
      );

    case "hyderabad":
      return (
        <>
          {/* Charminar four minarets & grand central arch */}
          <rect x="108" y="84" width="104" height="56" fill={s} />
          <rect x="104" y="48" width="12" height="92" fill={s} />
          <rect x="204" y="48" width="12" height="92" fill={s} />
          <rect x="128" y="58" width="9" height="30" fill={a} />
          <rect x="183" y="58" width="9" height="30" fill={a} />
          <path d="M104,48 Q110,36 116,48 Z" fill={a} />
          <path d="M204,48 Q210,36 216,48 Z" fill={a} />
          <path d="M140,140 L140,104 A20,20 0 0,1 180,104 L180,140 Z" fill={palette.skyBottom} />
          <rect x="0" y="138" width="320" height="18" fill={w} opacity="0.45" />
        </>
      );

    case "lucknow":
      return (
        <>
          {/* Charbagh Palace & Imambara domes + chhatris */}
          <rect x="46" y="96" width="228" height="44" fill={s} />
          <path d="M128,96 Q160,46 192,96 Z" fill={a} />
          <path d="M64,96 Q82,68 100,96 Z" fill={a} />
          <path d="M220,96 Q238,68 256,96 Z" fill={a} />
          <rect x="112" y="64" width="7" height="34" fill={s} />
          <rect x="201" y="64" width="7" height="34" fill={s} />
          {[76, 108, 146, 174, 212, 240].map((x) => (
            <path key={x} d={`M${x},140 L${x},118 A8,8 0 0,1 ${x + 14},118 L${x + 14},140 Z`} fill={palette.skyBottom} opacity="0.72" />
          ))}
        </>
      );

    case "pune":
      return (
        <>
          {/* Sahyadri mountain ridge */}
          <polygon points="0,140 58,76 124,140" fill={a} opacity="0.45" />
          <polygon points="186,140 256,68 320,140" fill={a} opacity="0.5" />
          {/* Shaniwar Wada fort bastion */}
          <rect x="86" y="88" width="148" height="52" fill={s} />
          <rect x="76" y="76" width="26" height="64" rx="4" fill={s} />
          <rect x="218" y="76" width="26" height="64" rx="4" fill={s} />
          <path d="M140,140 L140,106 A20,20 0 0,1 180,106 L180,140 Z" fill={palette.skyBottom} />
        </>
      );

    case "ahmedabad":
      return (
        <>
          {/* Sabarmati Atal Pedestrian Bridge inspired geometric arches */}
          <path d="M26,130 Q100,52 174,130" fill="none" stroke={s} strokeWidth="5" />
          <path d="M146,130 Q220,52 294,130" fill="none" stroke={a} strokeWidth="5" />
          <line x1="14" y1="130" x2="306" y2="130" stroke={s} strokeWidth="5" />
          {/* Sidi Saiyyed central arch accent */}
          <circle cx="160" cy="94" r="18" fill={a} opacity="0.85" />
          <circle cx="160" cy="94" r="11" fill={palette.skyBottom} opacity="0.8" />
          <rect x="0" y="134" width="320" height="22" fill={w} opacity="0.5" />
        </>
      );

    case "kanpur":
      return (
        <>
          {/* Kanpur Central Heritage Dome & Clock Tower + Ganga Bridge */}
          <rect x="66" y="96" width="188" height="40" fill={s} />
          <path d="M132,96 Q160,48 188,96 Z" fill={a} />
          <circle cx="160" cy="76" r="7" fill={COLORS.common.white} opacity="0.9" />
          <path d="M78,96 Q92,76 106,96 Z" fill={a} />
          <path d="M214,96 Q228,76 242,96 Z" fill={a} />
          <rect x="0" y="136" width="320" height="20" fill={w} opacity="0.48" />
        </>
      );

    default:
      return (
        <>
          <rect x="78" y="86" width="164" height="54" fill={s} />
          <path d="M132,86 Q160,48 188,86 Z" fill={a} />
          <rect x="34" y="106" width="34" height="34" fill={a} opacity="0.7" />
          <rect x="252" y="102" width="36" height="38" fill={a} opacity="0.7" />
        </>
      );
  }
};

export default function CityLandmarkArt({ cityId, animateTrain = true }) {
  const uid = useId().replace(/:/g, "");
  const palette = COLORS.cityGuide.art[cityId] ?? COLORS.cityGuide.art.default;
  const gradId = `rj-sky-${uid}`;

  return (
    <ArtFrame aria-hidden="true">
      <svg viewBox="0 0 320 176" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="100%" stopColor={palette.skyBottom} />
          </linearGradient>
        </defs>

        {/* Atmospheric sky */}
        <rect x="0" y="0" width="320" height="176" fill={`url(#${gradId})`} />

        {/* Glowing sun */}
        <circle cx="264" cy="40" r="24" fill={COLORS.common.white} opacity="0.22" />
        <circle cx="264" cy="40" r="14" fill={COLORS.common.white} opacity="0.75" />

        {/* Drifting clouds */}
        <g className="rj-cloud" opacity="0.55" fill={COLORS.common.white}>
          <ellipse cx="76" cy="34" rx="22" ry="7" />
          <ellipse cx="90" cy="30" rx="14" ry="6" />
        </g>
        <g className="rj-cloud-slow" opacity="0.4" fill={COLORS.common.white}>
          <ellipse cx="204" cy="46" rx="18" ry="6" />
          <ellipse cx="216" cy="43" rx="12" ry="5" />
        </g>

        {/* City-specific iconic landmark */}
        {renderLandmark(cityId, palette)}

        {/* Foreground railway viaduct & gliding express train */}
        <rect x="0" y="152" width="320" height="24" fill={palette.silhouette} />
        <line x1="0" y1="152" x2="320" y2="152" stroke={COLORS.common.white} strokeWidth="1.5" opacity="0.45" />

        {animateTrain ? (
          <g className="rj-city-train">
            <rect x="0" y="141" width="52" height="9" rx="3" fill={COLORS.common.white} opacity="0.95" />
            <rect x="6" y="143" width="8" height="3.5" rx="1" fill={palette.skyTop} />
            <rect x="18" y="143" width="8" height="3.5" rx="1" fill={palette.skyTop} />
            <rect x="30" y="143" width="8" height="3.5" rx="1" fill={palette.skyTop} />
            <circle cx="51" cy="146" r="2" fill={COLORS.engine.beam} />
          </g>
        ) : null}
      </svg>
    </ArtFrame>
  );
}
