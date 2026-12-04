/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      borderRadius: { lg: 'var(--radius)', md: 'var(--radius)', sm: 'var(--radius)' },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        primary: { DEFAULT: 'var(--primary)', foreground: 'var(--primary-foreground)' },
        secondary: { DEFAULT: 'var(--secondary)', foreground: 'var(--secondary-foreground)' },
        muted: { DEFAULT: 'var(--muted)', foreground: 'var(--muted-foreground)' },
        accent: { DEFAULT: 'var(--accent)', foreground: 'var(--accent-foreground)' },
        destructive: { DEFAULT: 'var(--destructive)', foreground: 'var(--destructive-foreground)' },
        night: 'var(--color-paper)',
        panel: 'var(--color-paper-2)',
        ice: 'var(--color-ink)',
        'ice-dim': 'var(--color-muted)',
        'neon-green': 'var(--color-accent)',
        'neon-cyan': 'var(--color-branch-languages)',
        'neon-gold': 'var(--color-gold)',
        'neon-violet': 'var(--color-branch-cloud)',
        'neon-rose': 'var(--color-branch-tools)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        mono: ['var(--font-body)'],
        sans: ['var(--font-body)'],
      },
      boxShadow: {
        neon: '0 0 28px rgba(34, 243, 154, 0.24)',
        cyan: '0 0 28px rgba(111, 216, 255, 0.22)',
        gold: '0 0 28px rgba(255, 216, 74, 0.2)',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(-105%)' },
          '100%': { transform: 'translateX(105%)' },
        },
      },
      animation: {
        sweep: 'sweep 2.8s linear infinite',
      },
    },
  },
  plugins: [],
}
