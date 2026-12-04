import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/JS-project/" : "/",
  plugins: [tailwindcss()],
}));
