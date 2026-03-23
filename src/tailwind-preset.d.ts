declare const themePreset: {
  darkMode: "class";
  theme: {
    extend: {
      fontFamily: {
        serif: string[];
        sans: string[];
        mono: string[];
      };
      colors: Record<string, unknown>;
      borderRadius: Record<string, string>;
      boxShadow: Record<string, string>;
    };
  };
};

export default themePreset;
