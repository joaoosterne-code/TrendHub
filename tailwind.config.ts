import { defineConfig } from 'tailwindcss'
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,html}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#06B6D4', // ciano
        secondary: '#2563EB', // azul
        accent: '#8B5CF6', // violeta
        gray: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B', // cinza
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A', // tema escuro
        },
        'dark-bg': '#0F172A',
        'light-bg': '#FFFFFF',
      },
    },
  },
  plugins: [],
}

export default defineConfig(config)
