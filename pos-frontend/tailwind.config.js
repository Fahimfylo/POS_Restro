/** @type {import('tailwindcss').Config} */
import { theme } from './src/theme';

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Theme
        light: {
          primary: theme.colors.light.primary,
          secondary: theme.colors.light.secondary,
          background: theme.colors.light.background,
          surface: theme.colors.light.surface,
          textPrimary: theme.colors.light.textPrimary,
          textSecondary: theme.colors.light.textSecondary,
          border: theme.colors.light.border,
        },
        // Dark Theme
        dark: {
          primary: theme.colors.dark.primary,
          secondary: theme.colors.dark.secondary,
          background: theme.colors.dark.background,
          surface: theme.colors.dark.surface,
          textPrimary: theme.colors.dark.textPrimary,
          textSecondary: theme.colors.dark.textSecondary,
          border: theme.colors.dark.border,
        },
      },
      fontFamily: {
        sans: theme.typography.fontFamily.sans,
      },
      spacing: theme.spacing,
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
}