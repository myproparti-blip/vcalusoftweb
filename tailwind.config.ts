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
        // Primary brand color - Deep Indigo SaaS
        primary: {
          50: '#f8fafc',
          100: '#f0f7ff',
          200: '#e0effe',
          300: '#bde9ff',
          400: '#7dd3fc',
          500: '#3b82f6', // Primary blue
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // Accent colors
        accent: {
          cyan: '#06b6d4',
          emerald: '#10b981',
          rose: '#f43f5e',
        },
        // Tonal variations for premium depth
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          150: '#eff2f5',
          200: '#e5e7eb',
        },
        // Ultra-premium surface system
        surface: {
          base: '#ffffff',
          alt: '#f9fafb',
          elevated: '#f5f7fa',
          focus: '#f0f4f9',
          overlay: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xs: '0.375rem',
        sm: '0.5rem',
        base: '0.625rem',
        lg: '0.75rem',
        xl: '0.875rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        // Ultra-premium elevation system - almost invisible, extremely subtle
        none: 'none',
        xs: '0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        sm: '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.02)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.06), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
        // Elite card elevation system - tonal separation primary
        'card-sm': '0 2px 4px rgba(0, 0, 0, 0.02)',
        'card-md': '0 4px 8px rgba(0, 0, 0, 0.04)',
        'card-lg': '0 8px 16px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 24px rgba(0, 0, 0, 0.08)',
        'card-focus': '0 16px 32px rgba(0, 0, 0, 0.1)',
        // Inner depth for buttons
        'inner-sm': 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 4px rgba(0, 0, 0, 0.08)',
        'inner-md': 'inset 0 2px 4px rgba(255, 255, 255, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1)',
      },
      spacing: {
        18: '4.5rem',
        20: '5rem',
      },
      fontSize: {
        // Improved typography scale
        xs: ['0.8125rem', { lineHeight: '1.5rem', letterSpacing: '0.004em' }],
        sm: ['0.875rem', { lineHeight: '1.5rem', letterSpacing: '0.003em' }],
        base: ['1rem', { lineHeight: '1.6rem', letterSpacing: '0.002em' }],
        lg: ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '0.001em' }],
        xl: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '0em' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.005em' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.01em' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.015em' }],
        '5xl': ['3rem', { lineHeight: '3rem', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '3.75rem', letterSpacing: '-0.025em' }],
        '7xl': ['4.5rem', { lineHeight: '4.5rem', letterSpacing: '-0.03em' }],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'smooth-out': 'cubic-bezier(0, 0, 0.2, 1)',
        elite: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        120: '120ms',
        150: '150ms',
        200: '200ms',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
      },
    },
  },
  plugins: [],
}

export default config
