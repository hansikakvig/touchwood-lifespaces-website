// Original Touchwood Lifespaces logo.
// "color" = olive mark + forest green text (for light backgrounds), otherwise white.
export default function Logo({ color = false, height = 44 }) {
  return (
    <img
      src={color ? "/images/logo-color.png" : "/images/logo.png"}
      alt="Touchwood Lifespaces"
      height={height}
      style={{ height, width: "auto", display: "block" }}
      className="logo"
    />
  );
}
