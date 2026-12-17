import type { Config } from "tailwindcss";

// Los colores viven como variables CSS en src/index.css.
// Para cambiar la identidad visual basta con editar esas variables.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
        durazno: "hsl(var(--durazno))",
        coral: "hsl(var(--coral))",
        arena: "hsl(var(--arena))",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      borderRadius: { lg: "var(--radius)", xl: "calc(var(--radius) + 0.25rem)" },
    },
  },
  plugins: [],
} satisfies Config;
