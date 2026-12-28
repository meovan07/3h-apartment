import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Values live in src/app/globals.css so a season can override them
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        cream: 'rgb(var(--c-cream) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        'gold-lt': 'rgb(var(--c-gold-lt) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        bar: 'rgb(var(--c-bar) / <alpha-value>)',
        'on-bar': 'rgb(var(--c-on-bar) / <alpha-value>)',
        'bar-accent': 'rgb(var(--c-bar-accent) / <alpha-value>)',
        'bar-cta': 'rgb(var(--c-bar-cta) / <alpha-value>)',
        'on-bar-cta': 'rgb(var(--c-on-bar-cta) / <alpha-value>)',
        dark:      '#1b1512',  // deepest walnut
        highlight: '#eee296',  // warm yellow — optional contrast accent
      },
      fontFamily: {
        serif: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      gridTemplateColumns: {
        hero: '55% 45%',
      },
    },
  },
  plugins: [],
}

export default config
