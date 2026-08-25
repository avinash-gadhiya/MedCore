/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0f62fe",
        "primary-hover": "#0043ce",
        "primary-container": "#d0e2ff",
        "primary-fixed": "#d0e2ff",
        "primary-fixed-dim": "#78a9ff",
        "on-primary": "#ffffff",
        "on-primary-container": "#161616",
        "on-primary-fixed-variant": "#0043ce",
        "on-primary-fixed": "#001d6c",
        
        "secondary": "#6f6f6f",
        "secondary-container": "#e0e0e0",
        "secondary-fixed": "#e0e0e0",
        "secondary-fixed-dim": "#c6c6c6",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#525252",
        "on-secondary-fixed": "#161616",
        "on-secondary-fixed-variant": "#525252",

        "tertiary": "#198038",
        "tertiary-container": "#a7f0ba",
        "tertiary-fixed": "#a7f0ba",
        "tertiary-fixed-dim": "#42be65",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#044317",
        "on-tertiary-fixed": "#022d0d",
        "on-tertiary-fixed-variant": "#044317",

        "background": "#ffffff",
        "on-background": "#161616",

        "surface": "#ffffff",
        "surface-bright": "#ffffff",
        "surface-dim": "#e0e0e0",
        "surface-variant": "#f4f4f4",
        "surface-container": "#f4f4f4",
        "surface-container-low": "#f4f4f4",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e0e0e0",
        "surface-container-highest": "#c6c6c6",
        "surface-tint": "#0f62fe",

        "on-surface": "#161616",
        "on-surface-variant": "#525252",

        "outline": "#8d8d8d",
        "outline-variant": "#e0e0e0",

        "error": "#da1e28",
        "error-container": "#fff1f1",
        "on-error": "#ffffff",
        "on-error-container": "#750e13",

        "inverse-surface": "#393939",
        "inverse-on-surface": "#f4f4f4",
        "inverse-primary": "#78a9ff",
      },
      fontFamily: {
        headline: ["'IBM Plex Sans'", "sans-serif"],
        display: ["'IBM Plex Sans'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        label: ["'IBM Plex Sans'", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0px",
        none: "0px",
        sm: "2px",
        md: "4px",
        lg: "6px",
      }
    },
  },
  plugins: [],
}
