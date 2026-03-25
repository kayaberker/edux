import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './frontend/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette — Midnight Academia
        'cyber-bg':     '#05091A',   // deep midnight navy
        'cyber-bg-2':   '#08102B',   // sidebar / secondary bg
        'cyber-card':   '#0D1830',   // card surface
        'cyber-card-2': '#112040',   // elevated card
        'cyber-border': '#1A2E52',   // blue-tinted border
        'cyber-green':  '#06D6A0',   // teal-emerald (was neon green)
        'cyber-blue':   '#4A90E2',   // electric blue (primary)
        'cyber-pink':   '#8B5CF6',   // violet (was neon pink)
        'cyber-yellow': '#F5A623',   // warm amber / gold
        'cyber-red':    '#EF4444',   // rose red
        'cyber-text':   '#E8F0FE',   // soft blue-white
        'cyber-muted':  '#6A8AB8',   // steel blue-grey
        // Legacy compat
        bg: '#05091A',
        card: '#0D1830',
        'card-border': '#1A2E52',
        text: '#E8F0FE',
        'text-muted': '#6A8AB8',
        accent: '#4A90E2',
        'accent-btn': '#4A90E2',
        'border-light': '#1A2E52',
        'error-bg': '#1A0B14',
        'error-border': '#EF4444',
        'error-text': '#FCA5A5',
        'success-bg': '#051A14',
        'success-border': '#06D6A0',
        'success-text': '#06D6A0',
      },
      fontFamily: {
        sans:    ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card:  '12px',
        cyber: '8px',
      },
      boxShadow: {
        'cyber-green': '0 4px 24px rgba(6,214,160,0.12)',
        'cyber-blue':  '0 4px 24px rgba(74,144,226,0.15)',
        'cyber-pink':  '0 4px 24px rgba(139,92,246,0.12)',
        'cyber-sm':    '0 2px 8px rgba(74,144,226,0.10)',
        'card':        '0 1px 3px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.2)',
        'card-hover':  '0 4px 32px rgba(74,144,226,0.12)',
      },
      animation: {
        'fade-in':       'fade-in 0.2s ease-out',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'float':         'float 6s ease-in-out infinite',
        'pulse-soft':    'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
