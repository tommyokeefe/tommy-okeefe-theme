export declare const THEME_STORAGE_KEY = "theme";
export declare const THEME_VALUES: string[];
export declare const THEME_CHANGE_EVENT = "tommy-theme-change";

export interface ThemeSyncOptions {
  root?: HTMLElement;
  storage?: Storage;
  win?: Window;
  disableTransitions?: boolean;
}

export interface ThemeSyncResult {
  preference: string;
  theme: "light" | "dark";
}

export interface ThemeInitResult extends ThemeSyncResult {
  dispose: () => void;
}

export declare function getStoredThemePreference(storage?: Storage): string;
export declare function resolveThemePreference(
  preference: string,
  win?: Window,
): "light" | "dark";
export declare function applyTheme(
  theme: "light" | "dark",
  options?: ThemeSyncOptions,
): boolean;
export declare function syncTheme(options?: ThemeSyncOptions): ThemeSyncResult;
export declare function setThemePreference(
  preference: string,
  options?: ThemeSyncOptions,
): ThemeSyncResult;
export declare function initTheme(options?: ThemeSyncOptions): ThemeInitResult;
