import type { Config } from "tailwindcss"

export default { 
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], 
  theme: { 
    extend: { 
      colors: { 
        'finnish-blue': 'var(--primary, #003580)' 
      }, 
      fontFamily: { 
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'] 
      } 
    } 
  }, 
  plugins: [], 
  darkMode: 'class' 
} as Config
