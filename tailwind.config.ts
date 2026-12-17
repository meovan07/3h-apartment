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
        ink:       '#09473c',
        cream:     '#fff8e9',
        muted:     '#38554b',
        gold:      '#b32b22',
        'gold-lt': '#f1e6d6',  // light sand tint
        surface:   '#e2f0e7',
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
