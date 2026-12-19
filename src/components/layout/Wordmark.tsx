import { CORNER_PATH, BRAND } from "../ui/corners";

/** Header and footer brand lockup: the four-corner mark plus the wordmark, built from brand geometry. */
export function Wordmark({ surface = "dark", className }: { surface?: "dark" | "light"; className?: string }) {
  const neutral = surface === "dark" ? BRAND.white : BRAND.ink;
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="30" height="30" viewBox="-76 -76 152 152" aria-hidden="true">
        {[0, 90, 180, 270].map((r) => (
          <path key={r} d={CORNER_PATH} transform={`rotate(${r})`} fill={r === 0 || r === 180 ? neutral : BRAND.blue} />
        ))}
        <g transform="rotate(45)">
          <path
            fillRule="evenodd"
            fill={BRAND.blue}
            d="M-15 -25H15A10 10 0 0 1 25 -15V15A10 10 0 0 1 15 25H-15A10 10 0 0 1 -25 15V-15A10 10 0 0 1 -15 -25ZM0 -11A11 11 0 1 0 0 11A11 11 0 1 0 0 -11Z"
          />
        </g>
      </svg>
      <span style={{ fontSize: "1.375rem", letterSpacing: "-0.04em", lineHeight: 1, fontStretch: "104%", color: neutral }}>
        <span style={{ fontWeight: 700 }}>UNO</span>
        <span style={{ fontWeight: 400, color: BRAND.blue }}>view</span>
      </span>
    </span>
  );
}

export default Wordmark;
