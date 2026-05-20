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
        background: '#080808',
        surface: '#0d0d0d',
        'surface-2': '#131313',
        'surface-3': '#1a1a1a',
        border: '#1a1a1a',
        'border-hover': '#272727',
        accent: '#e5e5e5',
        'accent-hover': '#d4d4d4',
        'accent-red': '#EF4444', // <-- ADD THIS LINE
        muted: '#6b6b6b',
        'text-primary': '#e5e5e5',
        'text-secondary': '#a0a0a0',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config