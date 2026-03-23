export const THEME_STORAGE_KEY = "theme";
export const THEME_VALUES = ["light", "dark", "system"];
export const THEME_CHANGE_EVENT = "tommy-theme-change";

function isValidThemePreference(value) {
  return typeof value === "string" && THEME_VALUES.includes(value);
}

function getDefaultWindow(win) {
  return win ?? (typeof window !== "undefined" ? window : undefined);
}

function getDefaultRoot(root, win) {
  return root ?? win?.document?.documentElement;
}

export function getStoredThemePreference(storage) {
  const activeStorage =
    storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  const rawValue = activeStorage?.getItem(THEME_STORAGE_KEY);

  return isValidThemePreference(rawValue) ? rawValue : "system";
}

export function resolveThemePreference(preference, win) {
  if (preference === "light" || preference === "dark") {
    return preference;
  }

  const activeWindow = getDefaultWindow(win);
  const prefersDark = activeWindow?.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  return prefersDark ? "dark" : "light";
}

export function applyTheme(theme, options = {}) {
  const activeWindow = getDefaultWindow(options.win);
  const root = getDefaultRoot(options.root, activeWindow);
  if (!root) {
    return theme === "dark";
  }

  const isDark = theme === "dark";
  const apply = () => {
    root.classList.toggle("dark", isDark);
    root.dataset.theme = theme;
    root.style.colorScheme = isDark ? "dark" : "light";
  };

  if (options.disableTransitions === false || !activeWindow?.document?.head) {
    apply();
  } else {
    const css = activeWindow.document.createElement("style");
    css.appendChild(
      activeWindow.document.createTextNode(
        `* {
           -webkit-transition: none !important;
           -moz-transition: none !important;
           -o-transition: none !important;
           -ms-transition: none !important;
           transition: none !important;
        }`,
      ),
    );

    activeWindow.document.head.appendChild(css);
    apply();
    activeWindow.getComputedStyle(css).opacity;
    activeWindow.document.head.removeChild(css);
  }

  activeWindow?.dispatchEvent(
    new CustomEvent(THEME_CHANGE_EVENT, {
      detail: {
        theme,
        isDark,
      },
    }),
  );

  return isDark;
}

export function syncTheme(options = {}) {
  const activeWindow = getDefaultWindow(options.win);
  const preference = getStoredThemePreference(options.storage);
  const resolvedTheme = resolveThemePreference(preference, activeWindow);
  const root = getDefaultRoot(options.root, activeWindow);

  applyTheme(resolvedTheme, { root, win: activeWindow });
  if (root) {
    root.dataset.themePreference = preference;
  }

  return {
    preference,
    theme: resolvedTheme,
  };
}

export function setThemePreference(preference, options = {}) {
  if (!isValidThemePreference(preference)) {
    throw new Error(`Unsupported theme preference: ${String(preference)}`);
  }

  const activeStorage =
    options.storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  activeStorage?.setItem(THEME_STORAGE_KEY, preference);

  return syncTheme(options);
}

export function initTheme(options = {}) {
  const activeWindow = getDefaultWindow(options.win);
  const root = getDefaultRoot(options.root, activeWindow);
  const sync = () => syncTheme({ ...options, win: activeWindow, root });

  const currentTheme = sync();
  const mediaQuery = activeWindow?.matchMedia?.("(prefers-color-scheme: dark)");
  if (!mediaQuery) {
    return {
      ...currentTheme,
      dispose: () => {},
    };
  }

  const handleChange = () => {
    if (getStoredThemePreference(options.storage) === "system") {
      sync();
    }
  };

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleChange);
  } else if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(handleChange);
  }

  return {
    ...currentTheme,
    dispose: () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleChange);
      } else if (typeof mediaQuery.removeListener === "function") {
        mediaQuery.removeListener(handleChange);
      }
    },
  };
}
