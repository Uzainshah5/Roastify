/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "var(--color-border)",
        input: "var(--color-input)",
        ring: "var(--color-ring)",
        background: "var(--color-background)" /* gray-50 */,
        foreground: "var(--color-foreground)" /* gray-900 */,
        primary: {
          DEFAULT: "var(--color-primary)" /* gray-900 */,
          foreground: "var(--color-primary-foreground)" /* white */,
        },
        secondary: {
          DEFAULT: "var(--color-secondary)" /* gray-700 */,
          foreground: "var(--color-secondary-foreground)" /* white */,
        },
        accent: {
          DEFAULT: "var(--color-accent)" /* orange-500 */,
          foreground: "var(--color-accent-foreground)" /* white */,
        },
        destructive: {
          DEFAULT: "var(--color-destructive)" /* red-500 */,
          foreground: "var(--color-destructive-foreground)" /* white */,
        },
        success: {
          DEFAULT: "var(--color-success)" /* green-500 */,
          foreground: "var(--color-success-foreground)" /* white */,
        },
        warning: {
          DEFAULT: "var(--color-warning)" /* amber-500 */,
          foreground: "var(--color-warning-foreground)" /* black */,
        },
        error: {
          DEFAULT: "var(--color-error)" /* red-500 */,
          foreground: "var(--color-error-foreground)" /* white */,
        },
        muted: {
          DEFAULT: "var(--color-muted)" /* gray-100 */,
          foreground: "var(--color-muted-foreground)" /* gray-600 */,
        },
        card: {
          DEFAULT: "var(--color-card)" /* white */,
          foreground: "var(--color-card-foreground)" /* gray-900 */,
        },
        popover: {
          DEFAULT: "var(--color-popover)" /* white */,
          foreground: "var(--color-popover-foreground)" /* gray-900 */,
        },
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "6px",
      },
      fontFamily: {
        heading: ["Crimson Text", "serif"],
        body: ["Source Sans 3", "sans-serif"],
        caption: ["IBM Plex Sans", "sans-serif"],
        data: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        sm: "0 2px 4px rgba(0, 0, 0, 0.08)",
        DEFAULT: "0 4px 8px rgba(0, 0, 0, 0.12)",
        md: "0 6px 12px rgba(0, 0, 0, 0.12)",
        lg: "0 12px 24px rgba(0, 0, 0, 0.16)",
        xl: "0 20px 40px -8px rgba(0, 0, 0, 0.16)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      maxWidth: {
        "8xl": "90rem",
        prose: "70ch",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("tailwindcss-animate")],
};
