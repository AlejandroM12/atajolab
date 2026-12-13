import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";

// Display: Bricolage Grotesque. Wide, slightly irregular grotesque with real character at huge sizes.
export const headingFont = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

// Body and labels: Instrument Sans.
export const bodyFont = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Editorial accent: Instrument Serif italic, used sparingly for expressive words.
export const serifFont = Instrument_Serif({
  variable: "--font-serif-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const fontVariables = `${headingFont.variable} ${bodyFont.variable} ${serifFont.variable}`;
