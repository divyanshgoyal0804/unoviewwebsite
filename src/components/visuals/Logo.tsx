import { CORNER_PATH, BRAND } from "../ui/corners";

export interface LogoProps {
  surface?: "dark" | "light";
  variant?: "horizontal" | "mark";
  /** Rendered height in px of the mark (horizontal lockup scales with it) */
  height?: number;
  className?: string;
  /** Accessible name. Pass "" when the logo sits next to the brand name as decoration. */
  title?: string;
}

function Mark({ neutral }: { neutral: string }) {
  return (
    <>
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d={CORNER_PATH} transform={`rotate(${r})`} fill={r === 90 || r === 270 ? BRAND.blue : neutral} />
      ))}
      <path
        fillRule="evenodd"
        fill={BRAND.blue}
        transform="rotate(45)"
        d="M-15 -25H15A10 10 0 0 1 25 -15V15A10 10 0 0 1 15 25H-15A10 10 0 0 1 -25 15V-15A10 10 0 0 1 -15 -25ZM0 -11A11 11 0 1 0 0 11A11 11 0 1 0 0 -11Z"
      />
    </>
  );
}

/**
 * UNOview logo from exact brand geometry. The wordmark is set live in the site font (Archivo): UNO bold, view regular.
 * On light surfaces the white corners and "UNO" become ink and "view" uses the deeper link blue for contrast.
 */
export function Logo({ surface = "dark", variant = "horizontal", height = 32, className, title = "UNOview" }: LogoProps) {
  const neutral = surface === "dark" ? BRAND.white : BRAND.ink;
  const view = surface === "dark" ? BRAND.blue : "#1F4FD8";
  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };
  if (variant === "mark") {
    return (
      <svg className={className} height={height} width={height} viewBox="-76 -76 152 152" {...a11y}>
        <Mark neutral={neutral} />
      </svg>
    );
  }
  // Horizontal: mark 152 units square, wordmark to its right. Text sized to the mark's optical height.
  const w = 152 + 34 + 360;
  return (
    <svg className={className} height={height} width={(height * w) / 152} viewBox={`-76 -76 ${w} 152`} {...a11y}>
      <Mark neutral={neutral} />
      <text
        x={152 - 76 + 34 - 4}
        y="26"
        fontFamily="var(--font-sans), 'Helvetica Neue', Arial, sans-serif"
        fontSize="84"
        letterSpacing="-4"
        style={{ fontStretch: "104%" }}
        fill={neutral}
      >
        <tspan fontWeight="700">UNO</tspan>
        <tspan fontWeight="400" fill={view}>
          view
        </tspan>
      </text>
    </svg>
  );
}

export default Logo;
