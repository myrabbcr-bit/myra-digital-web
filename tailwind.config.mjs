/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      // ── COULEURS MYRA DIGITAL WEB ──────────────────────────────────
      colors: {
        brand: {
          // Couleur principale — à définir avec Myra
          primary: '#0A0A0A',    // Fond dark
          accent: '#FFFFFF',     // Accent principal (blanc pour l'instant)
          // Tu changeras ces valeurs une fois la direction artistique choisie
        },
      },
      // ── TYPOGRAPHIE ───────────────────────────────────────────────
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cal Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      // ── ANIMATION ─────────────────────────────────────────────────
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
