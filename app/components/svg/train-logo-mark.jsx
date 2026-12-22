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
