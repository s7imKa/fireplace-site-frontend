export type Theme = "dark" | "light";

export const THEME_KEY = "theme";
export const DEFAULT_THEME: Theme = "dark";

/** Колір панелі браузера. Збігається з --night у app/globals.css */
export const THEME_COLORS: Record<Theme, string> = { dark: "#0e0b09", light: "#f6f0e8" };

/** Виконується під час розбору HTML, до першого малювання: збережена тема вмикається без спалаху темної */
export const themeScript = `(function(){try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="${THEME_COLORS.light}"}}catch(e){}})()`;

export function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Сховище недоступне: тема діє до перезавантаження сторінки
  }
}
