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
        // ── Stitch "Academic Luminary" surface hierarchy ──────────────────
        'surface':                   '#0e1224',
        'surface-dim':               '#0e1224',
        'surface-container-lowest':  '#080d1e',
        'surface-container-low':     '#161b2c',
        'surface-container':         '#1a1f31',
        'surface-container-high':    '#25293b',
        'surface-container-highest': '#2f3447',
        'surface-bright':            '#34384b',
        'surface-variant':           '#2f3447',

        // ── Stitch text / on-colors ───────────────────────────────────────
        'on-surface':         '#dee1fa',
        'on-surface-variant': '#c1c7d3',
        'on-background':      '#dee1fa',
        'outline':            '#8b919d',
        'outline-variant':    '#414751',
        'inverse-surface':    '#dee1fa',
        'inverse-on-surface': '#2b3042',

        // ── Stitch accent colors ──────────────────────────────────────────
        'primary':                '#a4c9ff',
        'primary-container':      '#4d93e5',
        'primary-fixed':          '#d4e3ff',
        'primary-fixed-dim':      '#a4c9ff',
        'on-primary':             '#00315d',
        'on-primary-container':   '#002a51',
        'on-primary-fixed':       '#001c39',
        'on-primary-fixed-variant':'#004883',
        'inverse-primary':        '#0060ac',
        'surface-tint':           '#a4c9ff',

        'secondary':              '#40efb7',
        'secondary-fixed':        '#54fdc4',
        'secondary-fixed-dim':    '#27e0a9',
        'secondary-container':    '#00d29c',
        'on-secondary':           '#003827',
        'on-secondary-container': '#00543d',
        'on-secondary-fixed':     '#002116',
        'on-secondary-fixed-variant': '#00513b',

        'tertiary':               '#ffb955',
        'tertiary-fixed':         '#ffddb4',
        'tertiary-fixed-dim':     '#ffb955',
        'tertiary-container':     '#c68200',
        'on-tertiary':            '#452b00',
        'on-tertiary-container':  '#3c2500',
        'on-tertiary-fixed':      '#291800',
        'on-tertiary-fixed-variant': '#633f00',

        'error':                  '#ffb4ab',
        'error-container':        '#93000a',
        'on-error':               '#690005',
        'on-error-container':     '#ffdad6',

        // ── cyber-* aliases (legacy compat — maps to Stitch tokens) ──────
        'cyber-bg':     '#0e1224',
        'cyber-bg-2':   '#1a1f31',
        'cyber-card':   '#25293b',
        'cyber-card-2': '#2f3447',
        'cyber-border': '#414751',
        'cyber-green':  '#40efb7',
        'cyber-blue':   '#a4c9ff',
        'cyber-pink':   '#c77dff',
        'cyber-yellow': '#ffb955',
        'cyber-red':    '#ffb4ab',
        'cyber-text':   '#dee1fa',
        'cyber-muted':  '#8b919d',

        // ── other legacy aliases ──────────────────────────────────────────
        bg: '#0e1224',
        card: '#25293b',
        'card-border': '#414751',
        text: '#dee1fa',
        'text-muted': '#8b919d',
        accent: '#a4c9ff',
        'accent-btn': '#4d93e5',
        'border-light': '#414751',
        'error-bg': '#1A0812',
        'error-border': '#ffb4ab',
        'error-text': '#ffdad6',
        'success-bg': '#051A14',
        'success-border': '#40efb7',
        'success-text': '#40efb7',
      },
      fontFamily: {
        sans:     ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        body:     ['Manrope', 'system-ui', 'sans-serif'],
        display:  ['Syne', 'system-ui', 'sans-serif'],
        headline: ['Syne', 'system-ui', 'sans-serif'],
        mono:     ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        label:    ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card:  '0.75rem',
        cyber: '0.75rem',
        full:  '9999px',
      },
      boxShadow: {
        'cyber-green': '0 0 20px rgba(64,239,183,0.15)',
        'cyber-blue':  '0 8px 24px rgba(164,201,255,0.25)',
        'cyber-pink':  '0 0 20px rgba(199,125,255,0.15)',
        'cyber-sm':    '0 2px 8px rgba(164,201,255,0.12)',
        'card':        '0 64px 64px rgba(0,0,0,0.4)',
        'card-hover':  '0 8px 32px rgba(164,201,255,0.15)',
        'ambient':     '64px 0 64px rgba(74,144,226,0.06)',
      },
      animation: {
        'fade-in':    'fade-in 0.2s ease-out',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'pulse-dot':  'pulse-dot 2s ease-in-out infinite',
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
        'pulse-dot': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':      { opacity: '1',   transform: 'scale(1.2)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
