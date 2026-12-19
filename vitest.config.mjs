import { defineConfig } from "vitest/config";
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

// Load local credentials before Vitest creates its setup and test workers.
// Explicit environment variables (including CI credentials) take precedence.
if (existsSync(".env.development")) {
  const environment = parseEnv(readFileSync(".env.development", "utf8"));
  for (const [key, value] of Object.entries(environment)) {
    process.env[key] ??= value;
  }
}

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 10000,
  },
});
