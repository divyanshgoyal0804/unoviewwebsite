import localFont from "next/font/local";

/**
 * Archivo variable, self-hosted. The wdth axis is exposed through font-stretch
 * (62% to 125%), so CSS can set `font-stretch: 112%` for display type.
 * Next generates size-adjusted fallback metrics so layout holds before the font loads.
 */
export const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  variable: "--font-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
