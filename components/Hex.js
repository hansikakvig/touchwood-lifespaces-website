// Hexagon shapes taken from the Touchwood logo mark (pointy top, softly rounded corners).
// <HexDefs /> is rendered once in the layout; any element with class "hex" is clipped to it.
export const HEX_PATH =
  "M0.5537 0.0268 L0.9463 0.2232 Q1 0.25 1 0.31 L1 0.69 Q1 0.75 0.9463 0.7768 L0.5537 0.9732 Q0.5 1 0.4463 0.9732 L0.0537 0.7768 Q0 0.75 0 0.69 L0 0.31 Q0 0.25 0.0537 0.2232 L0.4463 0.0268 Q0.5 0 0.5537 0.0268 Z";

export function HexDefs() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
      <defs>
        <clipPath id="hex" clipPathUnits="objectBoundingBox">
          <path d={HEX_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

// Thin hexagon outline used as a decorative accent.
export function HexLine({ className = "", style }) {
  return (
    <svg className={`hex-line ${className}`} style={style} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden>
      <path d={HEX_PATH} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
