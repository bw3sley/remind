module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: "#C02636",
        pressed: "#EB3C4D",
        accent: "#334FDC",
        highlight: "#6E83EC",
        ink: "#17222B",
        body: "#293C4C",
        muted: "#4D708F",
        line: "#A2B9CD",
        tag: "#CAD7E2",
        sky: "#D7E1EA",
        panel: "#E8EEF3",
        surface: "#F8FAFB",
      },
      fontFamily: {
        regular: ["NunitoSans_400Regular"],
        label: ["NunitoSans_600SemiBold"],
        heavy: ["NunitoSans_800ExtraBold"],
      },
    },
  },
};
