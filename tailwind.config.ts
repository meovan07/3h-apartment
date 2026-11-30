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
        ink:       '#2b2420',  // espresso — primary text & dark sections
        cream:     '#FFFDF9',  // warm white
        muted:     '#6f6155',  // warm taupe for secondary text
        gold:      '#9a6f3c',  // brass — CTA, icons, accents
        'gold-lt': '#f1e6d6',  // light sand tint
        surface:   '#f7f1e8',  // warm linen background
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
