// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
//   theme: {
//     extend: {
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//         display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
//       },
//       colors: {
//         brand: {
//           50: '#eff6ff',
//           100: '#dbeafe',
//           200: '#bfdbfe',
//           300: '#93c5fd',
//           400: '#60a5fa',
//           500: '#3b82f6',
//           600: '#2563eb',
//           700: '#1d4ed8',
//           800: '#1e40af',
//           900: '#1e3a8a',
//           950: '#172554',
//         },
//         accent: {
//           50: '#ecfeff',
//           100: '#cffafe',
//           200: '#a5f3fc',
//           300: '#67e8f9',
//           400: '#22d3ee',
//           500: '#06b6d4',
//           600: '#0891b2',
//           700: '#0e7490',
//         },
//       },
//       boxShadow: {
//         'soft': '0 2px 20px -2px rgba(16, 24, 40, 0.08)',
//         'card': '0 12px 40px -12px rgba(16, 24, 40, 0.12)',
//         'glow': '0 0 60px -15px rgba(37, 99, 235, 0.45)',
//       },
//       backgroundImage: {
//         'grid-pattern':
//           "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 0v40M40 0v40M0 0h40M0 40h40' stroke='%23e2e8f0' stroke-width='0.5'/%3E%3C/svg%3E\")",
//       },
//       keyframes: {
//         float: {
//           '0%, 100%': { transform: 'translateY(0px)' },
//           '50%': { transform: 'translateY(-12px)' },
//         },
//         'float-slow': {
//           '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
//           '50%': { transform: 'translateY(-18px) translateX(8px)' },
//         },
//         shimmer: {
//           '0%': { backgroundPosition: '-1000px 0' },
//           '100%': { backgroundPosition: '1000px 0' },
//         },
//         'gradient-shift': {
//           '0%, 100%': { backgroundPosition: '0% 50%' },
//           '50%': { backgroundPosition: '100% 50%' },
//         },
//       },
//       animation: {
//         float: 'float 6s ease-in-out infinite',
//         'float-slow': 'float-slow 9s ease-in-out infinite',
//         shimmer: 'shimmer 3s linear infinite',
//         'gradient-shift': 'gradient-shift 8s ease infinite',
//       },
//     },
//   },
//   plugins: [],
// };



/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        accent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
        },
        // Navy Blue Colors Added
        navy: {
          50: '#e8edf5',
          100: '#c5d0e6',
          200: '#9eb3d4',
          300: '#7796c2',
          400: '#587ab4',
          500: '#3a5ea6',
          600: '#2e4d8a',
          700: '#223d6e',
          800: '#162c52',
          900: '#0a1b36',
          950: '#050f1f',
        },
        // Additional utility colors
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      boxShadow: {
        'soft': '0 2px 20px -2px rgba(16, 24, 40, 0.08)',
        'card': '0 12px 40px -12px rgba(16, 24, 40, 0.12)',
        'glow': '0 0 60px -15px rgba(37, 99, 235, 0.45)',
        // Navy glow shadows
        'navy-glow': '0 0 60px -15px rgba(10, 27, 54, 0.45)',
        'navy-soft': '0 2px 20px -2px rgba(10, 27, 54, 0.08)',
      },
      backgroundImage: {
        'grid-pattern':
          "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 0v40M40 0v40M0 0h40M0 40h40' stroke='%23e2e8f0' stroke-width='0.5'/%3E%3C/svg%3E\")",
        // Navy gradient backgrounds
        'navy-gradient': 'linear-gradient(135deg, #0a1b36 0%, #162c52 50%, #223d6e 100%)',
        'navy-gradient-light': 'linear-gradient(135deg, #162c52 0%, #2e4d8a 50%, #3a5ea6 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        // Navy pulse animation
        'navy-pulse': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        // Glow animation for navy elements
        'navy-glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(10, 27, 54, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(10, 27, 54, 0.6)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'navy-pulse': 'navy-pulse 2s ease-in-out infinite',
        'navy-glow-pulse': 'navy-glow-pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};