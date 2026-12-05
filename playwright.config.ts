import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4174/portfolio/";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort",
    url: baseURL,
  },
});
