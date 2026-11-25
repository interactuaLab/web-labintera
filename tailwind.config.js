/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "tertiary-fixed-dim": "#ffb59d",
              "on-primary-fixed": "#001b3e",
              "on-surface": "#131c27",
              "tertiary-container": "#c53c00",
              "surface-container-high": "#e0e9f8",
              "on-surface-variant": "#414753",
              "surface-variant": "#dae3f2",
              "surface": "#f8f9ff",
              "outline-variant": "#c1c6d5",
              "surface-container-highest": "#dae3f2",
              "primary": "#0053a6",
              "on-tertiary": "#ffffff",
              "surface-dim": "#d2dbea",
              "secondary-fixed-dim": "#bec7d6",
              "secondary": "#565f6c",
              "on-background": "#131c27",
              "primary-fixed": "#d6e3ff",
              "on-error": "#ffffff",
              "background": "#f8f9ff",
              "inverse-on-surface": "#eaf1ff",
              "on-tertiary-fixed": "#390b00",
              "on-primary-container": "#ebefff",
              "inverse-primary": "#aac7ff",
              "outline": "#727784",
              "surface-bright": "#f8f9ff",
              "surface-container-lowest": "#ffffff",
              "on-secondary-fixed": "#131c27",
              "on-secondary-container": "#5a6370",
              "on-tertiary-fixed-variant": "#842500",
              "on-primary-fixed-variant": "#00458d",
              "on-primary": "#ffffff",
              "on-secondary-fixed-variant": "#3e4754",
              "surface-container": "#e5eefe",
              "secondary-fixed": "#dae3f2",
              "primary-container": "#046bd2",
              "surface-tint": "#005db8",
              "error-container": "#ffdad6",
              "inverse-surface": "#28313d",
              "tertiary-fixed": "#ffdbd0",
              "error": "#ba1a1a",
              "on-secondary": "#ffffff",
              "surface-container-low": "#eef4ff",
              "primary-fixed-dim": "#aac7ff",
              "on-error-container": "#93000a",
              "secondary-container": "#d7e0f0",
              "tertiary": "#9b2e00",
              "on-tertiary-container": "#ffebe5"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "fontFamily": {
              "headline": ["Inter"],
              "body": ["Inter"],
              "label": ["Inter"],
              "brand": ["Montserrat"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
