/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050510',
        surface: '#0a0a20',
        surfaceHighlight: '#0f0f30',
        primary: '#8B5CF6',
        primaryHover: '#7c3aed',
        secondary: '#3B82F6',
        accent: '#8B5CF6',
        text: '#e0e7ff',
        textSecondary: '#a0a0c0',
        border: '#1a1a4a',
        success: '#10b981',
        danger: '#ef4444',
        successGlow: 'rgba(16, 185, 129, 0.5)',
        dangerGlow: 'rgba(239, 68, 68, 0.5)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scanline': 'scanline 8s linear infinite',
        'grid': 'grid 20s linear infinite',
        'glitch': 'glitch 1s linear infinite',
        'pulse-border': 'pulse-border 2s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #8B5CF6, 0 0 10px #8B5CF6' },
          '100%': { boxShadow: '0 0 10px #8B5CF6, 0 0 20px #8B5CF6, 0 0 30px #3B82F6' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        grid: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        'grid-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        'pulse-border': {
          '0%, 100%': { borderColor: '#8B5CF6' },
          '50%': { borderColor: '#3B82F6' },
        },
        'glitch-anim': {
          '0%': { clip: 'rect(24px, 9999px, 90px, 0)' },
          '20%': { clip: 'rect(85px, 9999px, 140px, 0)' },
          '40%': { clip: 'rect(24px, 9999px, 90px, 0)' },
          '60%': { clip: 'rect(85px, 9999px, 140px, 0)' },
          '80%': { clip: 'rect(24px, 9999px, 90px, 0)' },
          '100%': { clip: 'rect(85px, 9999px, 140px, 0)' },
        },
        'glow-green': {
          '0%': { 
            boxShadow: '0 0 5px rgba(16, 185, 129, 0.3), 0 0 10px rgba(16, 185, 129, 0.2)',
          },
          '100%': { 
            boxShadow: '0 0 10px rgba(16, 185, 129, 0.5), 0 0 20px rgba(16, 185, 129, 0.3), 0 0 30px rgba(16, 185, 129, 0.2)',
          },
        },
        'glow-red': {
          '0%': { 
            boxShadow: '0 0 5px rgba(239, 68, 68, 0.3), 0 0 10px rgba(239, 68, 68, 0.2)',
          },
          '100%': { 
            boxShadow: '0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3), 0 0 30px rgba(239, 68, 68, 0.2)',
          },
        },
      },
    },
  },
  plugins: [],
}
