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
        'cyber-bg':     '#050810',
        'cyber-bg-2':   '#080d1a',
        'cyber-card':   '#0d1425',
        'cyber-card-2': '#111b30',
        'cyber-border': '#1a2a4a',
        'cyber-green':  '#00ffc8',
        'cyber-blue':   '#00c8ff',
        'cyber-pink':   '#ff00c8',
        'cyber-yellow': '#ffc800',
        'cyber-red':    '#ff4466',
        'cyber-text':   '#e0f0ff',
        'cyber-muted':  '#5a7a9a',
        bg: '#050810',
        card: '#0d1425',
        'card-border': '#1a2a4a',
        text: '#e0f0ff',
        'text-muted': '#5a7a9a',
        accent: '#00ffc8',
        'accent-btn': '#00c8a0',
        'border-light': '#1a2a4a',
        'error-bg': '#1a0812',
        'error-border': '#ff4466',
        'error-text': '#ff9ab0',
        'success-bg': '#001a12',
        'success-border': '#00ffc8',
        'success-text': '#00ffc8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card: '8px',
        cyber: '4px',
      },
      boxShadow: {
        'cyber-green': '0 0 12px rgba(0,255,200,0.3), 0 0 24px rgba(0,255,200,0.15)',
        'cyber-blue':  '0 0 12px rgba(0,200,255,0.3), 0 0 24px rgba(0,200,255,0.15)',
        'cyber-pink':  '0 0 12px rgba(255,0,200,0.3), 0 0 24px rgba(255,0,200,0.15)',
        'cyber-sm':    '0 0 6px rgba(0,255,200,0.2)',
      },
      animation: {
        'glow-pulse':    'glow-pulse 2s ease-in-out infinite',
        'scan-line':     'scan-line 3s linear infinite',
        'flicker':       'flicker 8s ease-in-out infinite',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'fade-in':       'fade-in 0.2s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%,100%': { boxShadow: '0 0 8px rgba(0,255,200,0.25)' },
          '50%':      { boxShadow: '0 0 20px rgba(0,255,200,0.5), 0 0 40px rgba(0,255,200,0.25)' },
        },
        'scan-line': {
          '0%':   { top: '-2px', opacity: '0.8' },
          '100%': { top: '100%', opacity: '0' },
        },
        'flicker': {
          '0%,100%': { opacity: '1' },
          '95%':     { opacity: '0.97' },
          '96%':     { opacity: '0.82' },
          '97%':     { opacity: '1' },
        },
        'slide-in-left': {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
