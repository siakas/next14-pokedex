import { defineConfig, devices } from "@playwright/test";

/** E2E テストで Next.js を起動するポート。開発サーバーの 3000 番と重ならないようにする */
const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

// テストの方針は docs/testing/test-plan.md を参照
export default defineConfig({
  testDir: "./e2e",
  // CI で test.only が残っていたら失敗にする
  forbidOnly: !!process.env.CI,
  // 不安定なテストを、再試行で隠さない
  retries: 0,
  // HTML のレポートは作るが自動では開かず、コマンドが終わらなくなるのを防ぐ
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    // 失敗したテストだけ、トレースを test-results/ に残す
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: BASE_URL,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
    // ローカルでは起動済みのサーバーを使い回す
    reuseExistingServer: !process.env.CI,
    // ビルドを含むため、既定の 60 秒より長く待つ
    timeout: 180_000,
  },
});
