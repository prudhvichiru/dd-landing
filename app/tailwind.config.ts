import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#201371',
          2: '#2c1f8c',
          3: '#3c2f96',
        },
        aqua: {
          DEFAULT: '#b2ffff',
          2: '#7fe9ef',
        },
        ink: {
          DEFAULT: '#17104f',
          2: '#4a4677',
        },
        tint: '#f4f3fc',
        line: '#e2dff5',
        err: '#b3261e',
        ok: '#0d6b52',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '14px',
        xl: '18px',
        '2xl': '22px',
        '3xl': '28px',
      },
      maxWidth: {
        wrap: '1240px',
      },
      boxShadow: {
        sm: '0 1px 2px rgb(20 10 80/.06), 0 4px 12px rgb(20 10 80/.08)',
        DEFAULT:
          '0 1px 3px rgb(20 10 80/.07), 0 6px 20px rgb(20 10 80/.09), 0 20px 60px rgb(20 10 80/.06)',
        lg: '0 4px 6px rgb(20 10 80/.05), 0 20px 60px rgb(20 10 80/.15), 0 40px 100px rgb(20 10 80/.08)',
      },
      animation: {
        pop: 'pop 0.7s cubic-bezier(0.2, 0.8, 0.3, 1.2) both',
        flow: 'flow 2.6s linear infinite',
        pulse: 'pulse 2s ease-in-out infinite',
        pageFade: 'pageFade 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        pop: { from: { opacity: '0', transform: 'scale(0.82)' } },
        flow: { to: { 'stroke-dashoffset': '-28' } },
        pulse: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.4' } },
        pageFade: { from: { opacity: '0', transform: 'translateY(10px)' } },
      },
    },
  },
  plugins: [],
} satisfies Config;
