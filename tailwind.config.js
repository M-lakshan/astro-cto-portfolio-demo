/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        cardForeground: "var(--card-foreground)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        destructive: "var(--destructive)",
        border: "var(--border)",
        // borderColor: { border: "var(--border)" },
        input: "var(--input)",
        ring: "var(--ring)",
        // ringColor: { ring: "var(--ring)" },
        sidebar: "var(--sidebar)",
        outline: {
          ring: "2px solid var(--ring)",
        },
        "chart-1": "var(--color-chart-1)",
        "chart-1a": "rgb(var(--chart-1a) / <alpha-value>)",
        "chart-2": "var(--color-chart-2)",
        "chart-2a": "rgb(var(--chart-2a) / <alpha-value>)",
        "chart-3": "var(--color-chart-3)",
        "chart-3a": "rgb(var(--chart-3a) / <alpha-value>)",
        "chart-4": "var(--color-chart-4)",
        "chart-4a": "rgb(var(--chart-4a) / <alpha-value>)",
        "chart-5": "var(--color-chart-5)",
        "chart-5a": "rgb(var(--chart-5a) / <alpha-value>)"
      },
      borderRadius: {
        sm: "calc(var(--radius) * 0.35)",
        md: "calc(var(--radius) * 0.65)",
        lg: "calc(var(--radius) * 0.85)",
        xl: "calc(var(--radius) * 1.25)",
      },
    },
  },
  plugins: [
    // require("tw-animate-css"),
  ],
  darkMode: "class",
};