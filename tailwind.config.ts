import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0A0A0F',
          light: '#12121C',
          card: '#161622',
          elevated: '#1E1E2E',
          border: 'rgba(255,255,255,0.06)',
          borderHover: 'rgba(255,255,255,0.12)',
        },
        neon: {
          magenta: '#FF2D78',
          cyan: '#00F0FF',
          purple: '#A855F7',
          yellow: '#FACC15',
          teal: '#2DD4BF',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A5A5B8',
          muted: '#6E6E80',
        },
      },
      fontFamily: {
        headline: ['Poppins', 'var(--font-poppins)', 'sans-serif'],
        body: ['Inter', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        'glow-magenta': '0 0 20px rgba(255, 45, 120, 0.25)',
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.25)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.25)',
        'glow-yellow': '0 0 20px rgba(250, 204, 21, 0.25)',
        'glow-teal': '0 0 20px rgba(45, 212, 191, 0.25)',
        'card': '0 8px 32px rgba(0,0,0,0.35)',
        'card-hover': '0 16px 48px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(0, 240, 255, 0.3)' },
          '50%': { boxShadow: '0 0 24px rgba(0, 240, 255, 0.6)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spin-slow': 'spinSlow 8s linear infinite',
        'bounce-in': 'bounceIn 0.4s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
