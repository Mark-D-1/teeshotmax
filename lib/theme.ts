export type ThemeName = "light" | "dark";
export type ThemePreference = ThemeName | "system";

export const THEME_KEY = "teeshot-theme";

export function resolveTheme(preference: ThemePreference): ThemeName {
  if (preference === "light" || preference === "dark") return preference;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const themeInitScript = `(function(){try{var k=localStorage.getItem("${THEME_KEY}");var p=(k==="light"||k==="dark"||k==="system")?k:"system";var t=p==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;
