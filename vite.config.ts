///<reference types="vitest" />

import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    ...configDefaults,
    globals: true, // Allows using 'describe', 'it', 'expect' without manual imports
    environment: "jsdom", // Sets the browser-like environment
    setupFiles: "./src/test/setup.ts", // Path to the setup file created in Step 3
    coverage: {
      provider: "v8",
      exclude: ["src/test/**", "src/types/**", "src/styles/**", "**/*.css"],
    },
  },
});
