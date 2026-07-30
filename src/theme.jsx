export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // Palette values for light mode using custom user colors
          primary: {
            main: "#B76C49", // Terracotta Rust
            light: "#c9815e",
            dark: "#8f4d2f",
            contrastText: "#ffffff",
          },
          secondary: {
            main: "#F8AE29", // Warm Amber Gold
            light: "#f9bf54",
            dark: "#d99216",
            contrastText: "#041421",
          },
          info: {
            main: "#4C7273", // Slate Teal
            light: "#86B9B0", // Mint Aqua
            dark: "#042630", // Petrol Dark Teal
            contrastText: "#ffffff",
          },
          background: {
            default: "#f2f4f4", // Light grayish backdrop
            paper: "#ffffff",
          },
          text: {
            primary: "#041421", // Deep Midnight Dark
            secondary: "#4C7273",
          },
          divider: "#d0d6d6",
        }
      : {
          // Palette values for dark mode using custom user colors
          primary: {
            main: "#F8AE29", // Warm Amber Gold
            light: "#f9bf54",
            dark: "#d99216",
            contrastText: "#041421",
          },
          secondary: {
            main: "#86B9B0", // Soft Mint Aqua
            light: "#a4d0c8",
            dark: "#4C7273",
            contrastText: "#041421",
          },
          info: {
            main: "#B76C49", // Terracotta Rust Accent
            light: "#c9815e",
            dark: "#8f4d2f",
            contrastText: "#ffffff",
          },
          background: {
            default: "#041421", // Deepest Midnight Dark Navy
            paper: "#042630", // Deep Petrol Teal Paper
          },
          text: {
            primary: "#d0d6d6", // Light Silver Fog
            secondary: "#86B9B0",
          },
          divider: "#4C7273",
        }),
  },
});


