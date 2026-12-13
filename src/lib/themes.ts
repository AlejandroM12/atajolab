/** Colour worlds shared by the hero, the services, the industries and the inner pages. */
export interface Theme {
  bg: string;
  fg: string;
  ac: string;
  panel: string;
}

export const areaThemes: Record<string, Theme> = {
  web: { bg: "#ece6da", fg: "#14120c", ac: "#c4410f", panel: "#f7f3ea" },
  software: { bg: "#0e0e10", fg: "#efeae0", ac: "#8d83ff", panel: "#1b1b22" },
  ia: { bg: "#3b2bff", fg: "#ffffff", ac: "#ffd23f", panel: "#2a1fc7" },
  diseno: { bg: "#ff5a1f", fg: "#140600", ac: "#ffffff", panel: "#ff7d4a" },
  video: { bg: "#17151f", fg: "#f4f1ff", ac: "#ff4f8b", panel: "#24212f" },
  productos: { bg: "#dfe8c9", fg: "#14200a", ac: "#2f6b14", panel: "#f1f6e3" },
  auditoria: { bg: "#dff0e8", fg: "#0c2a23", ac: "#0f8f6e", panel: "#f4fbf8" },
};

export function themeStyle(t: Theme): React.CSSProperties {
  return { "--hb": t.bg, "--hf": t.fg, "--ha": t.ac, "--hp": t.panel } as React.CSSProperties;
}
