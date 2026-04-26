import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// IMPORTANT: Replace 'fitness-tracker' with your actual GitHub repository name
export default defineConfig({
  plugins: [react()],
  base: "/fitness-app/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
