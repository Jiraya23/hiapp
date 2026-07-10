import { defineConfig } from "tailwindcss";
import shadcnPlugin from "shadcn-ui/plugin";


export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [
    shadcnPlugin, // ajoute shadcn ici
  ],
  darkMode : ["class"],
});