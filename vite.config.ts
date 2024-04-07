import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  define: {
    "global": {},
  },
  resolve: {
    mainFields: ["browser"],
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
