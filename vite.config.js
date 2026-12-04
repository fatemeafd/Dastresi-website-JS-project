import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/Dastresi-website-JS-project/" : "/",
  plugins: [tailwindcss()],
}));
