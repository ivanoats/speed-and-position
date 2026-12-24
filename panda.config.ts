import { defineConfig } from '@pandacss/dev'
import { verdantPreset } from '@sustainablewebsites/verdant-design'

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // preset-base supplies utilities and conditions such as `_hover`.
  // Verdant supplies the tokens, recipes, layout patterns and themes.
  presets: ['@pandacss/preset-base', verdantPreset],

  // Where to look for your css declarations
  include: ['./src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}'],

  // Files to exclude
  exclude: [],

  // Verdant's `container` pattern uses `md`, so these must stay
  theme: {
    extend: {
      breakpoints: { sm: '40rem', md: '48rem', lg: '64rem' },
      // This project asks for 48px touch targets; Verdant's default is 44px
      recipes: { button: { base: { minHeight: '48px' } } },
    },
  },

  // The output directory for your css system
  outdir: 'styled-system',

  // Enable JSX support
  jsxFramework: 'react',
})
