import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" so the built files work from any folder on the server
export default defineConfig({
  plugins: [react()],
  base: "./",
});
