import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Mock the microfrontend imports for testing
      "rickAndMortyApp/rickAndMortyApp": path.resolve(__dirname, "./src/test/mocks/rickAndMortyApp.ts"),
      "pokemonApp/pokemonApp": path.resolve(__dirname, "./src/test/mocks/pokemonApp.ts"),
    },
  },
})
