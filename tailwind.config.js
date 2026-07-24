/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // === Precision Document Logic design system (DESIGN.md) ===
        surface: {
          DEFAULT: "#f7f9fb",
          dim: "#d8dadc",
          bright: "#f7f9fb",
          lowest: "#ffffff",
          low: "#f2f4f6",
          container: "#eceef0",
          high: "#e6e8ea",
          highest: "#e0e3e5",
          variant: "#e0e3e5",
        },
        "on-surface": "#191c1e",
        "on-surface-variant": "#5c403c",
        "inverse-surface": "#2d3133",
        "inverse-on-surface": "#eff1f3",
        outline: {
          DEFAULT: "#916f6b",
          variant: "#e6bdb8",
        },
        primary: {
          DEFAULT: "#bb0214", // Action Red
          container: "#e02a2a",
          on: "#ffffff",
          "on-container": "#fffbff",
          tint: "#bf0816",
        },
        secondary: {
          DEFAULT: "#545f73", // Slate Blue
          container: "#d5e0f8",
          on: "#ffffff",
          "on-container": "#586377",
        },
        tertiary: {
          DEFAULT: "#0058be", // Trust Blue
          container: "#2170e4",
          on: "#ffffff",
          "on-container": "#fefcff",
        },
        danger: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
          on: "#ffffff",
          "on-container": "#93000a",
        },
        "border-subtle": "#e2e8f0",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg-mobile": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-md": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "600" }],
        code: ["14px", { lineHeight: "20px", fontWeight: "500" }],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "40px",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        "level-2": "0px 4px 6px -1px rgba(0,0,0,0.05), 0px 2px 4px -1px rgba(0,0,0,0.03)",
        "level-3": "0px 20px 25px -5px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};
