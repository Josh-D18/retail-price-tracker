// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          light: "var(--color-brand-light)",
          DEFAULT: "var(--color-brand)",
          dark: "var(--color-brand-dark)",
        },
        accent: {
          light: "var(--color-accent-light)",
          DEFAULT: "var(--color-accent)",
          dark: "var(--color-accent-dark)",
        },
        alert: {
          light: "var(--color-alert-light)",
          DEFAULT: "var(--color-alert)",
          dark: "var(--color-alert-dark)",
        },
        background: {
          light: "var(--color-bg-light)",
          dark: "var(--color-bg-dark)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        heading: ["Poppins", "ui-sans-serif", "system-ui"],
      },
    },
  },
};
