/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#FAF6EE', deep: '#F3ECDF' },
        card: '#FFFDF8',
        ink: { DEFAULT: '#1A2230', soft: '#5A6275', mute: '#8C92A1' },
        line: '#E9E0CF',
        brand: {
          50: '#EAF6F0',
          100: '#D2EEE2',
          400: '#1BB489',
          500: '#0FA277',
          600: '#0B7E5C',
          700: '#08654A',
        },
        honey: { 100: '#FBE9C9', 200: '#F8DBA4', 400: '#F2A93B', 500: '#E2962A' },
        coral: { 100: '#F8DDD7', 400: '#E8654F', 500: '#D24B36' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        jp: ['"Zen Maru Gothic"', 'system-ui', 'sans-serif'],
        sans: ['"Zen Maru Gothic"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '1.75rem',
        '5xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,34,48,0.04), 0 10px 26px -14px rgba(26,34,48,0.22)',
        lift: '0 2px 6px rgba(26,34,48,0.05), 0 22px 44px -18px rgba(26,34,48,0.32)',
        ink: '0 12px 26px -10px rgba(26,34,48,0.5)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.5)',
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '55%': { transform: 'scale(1.12)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        rise: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'rise-sm': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '20%,60%': { transform: 'translateX(-5px)' },
          '40%,80%': { transform: 'translateX(5px)' },
        },
        'check-draw': {
          '0%': { strokeDashoffset: '52' },
          '100%': { strokeDashoffset: '0' },
        },
        'mark-draw': {
          '0%': { backgroundSize: '0% 0.62em' },
          '100%': { backgroundSize: '100% 0.62em' },
        },
        'ring-pulse': {
          '0%': { transform: 'scale(0.6)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0) rotate(var(--rot,0deg))' },
          '50%': { transform: 'translateY(-7px) rotate(var(--rot,0deg))' },
        },
        spark: {
          '0%': { transform: 'translateY(0) scale(0.4)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'translateY(-46px) scale(1)', opacity: '0' },
        },
        'tab-pop': {
          '0%': { transform: 'translateY(4px) scale(0.9)' },
          '100%': { transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.45s cubic-bezier(0.34,1.56,0.64,1)',
        rise: 'rise 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'rise-sm': 'rise-sm 0.4s ease-out both',
        shake: 'shake 0.4s ease-in-out',
        'check-draw': 'check-draw 0.5s 0.1s ease-out forwards',
        'mark-draw': 'mark-draw 0.6s 0.15s cubic-bezier(0.22,1,0.36,1) forwards',
        'ring-pulse': 'ring-pulse 0.7s ease-out forwards',
        floaty: 'floaty 6s ease-in-out infinite',
        spark: 'spark 0.7s ease-out forwards',
        'tab-pop': 'tab-pop 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
