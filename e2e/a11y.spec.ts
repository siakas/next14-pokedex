import { expect, test } from "./fixtures/network";

// 見出しの構造とアクセシブルな名前を確かめる（Issue #31）

test.describe("一覧ページの見出し", () => {
  test("h1 が「ポケモン図鑑」の 1 個だけである", async ({ page }) => {
    await page.goto("/");
    // カードの表示を待ってから数え、カードの中の h1 も数に含める
    await expect(page.getByRole("link", { name: /リザードン/ })).toBeVisible();

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("ポケモン図鑑");
  });
});

test.describe("詳細ページの見出しとラベル", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/pokemon/6");
    await expect(page.getByText("かえんポケモン")).toBeVisible();
  });

  test("h1 がポケモン名の 1 個だけである", async ({ page }) => {
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("リザードン");
  });

  test("各セクションの見出しが h2 である", async ({ page }) => {
    for (const name of [
      "基礎データ",
      "捕獲成功率",
      "タマゴと性別",
      "タイプ相性による弱点",
      "言語別の名称",
      /種族値/,
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("分類・Chip・捕獲係数のラベルと図鑑番号は見出しではない", async ({
    page,
  }) => {
    for (const name of [
      "かえんポケモン",
      "タイプ",
      "たかさ",
      "おもさ",
      /捕獲係数/,
      "#0006",
    ]) {
      await expect(
        page.getByRole("heading", { name, exact: true }),
      ).toHaveCount(0);
    }
  });

  test("前後ボタンに「前のポケモン」「次のポケモン」の名前がある", async ({
    page,
  }) => {
    await expect(
      page.getByRole("link", { name: "前のポケモン" }),
    ).toHaveAttribute("href", "/pokemon/5");
    await expect(
      page.getByRole("link", { name: "次のポケモン" }),
    ).toHaveAttribute("href", "/pokemon/7");
  });

  test("種族値のプログレスバーの名前が日本語である", async ({ page }) => {
    for (const name of [
      "HP",
      "こうげき",
      "ぼうぎょ",
      "とくこう",
      "とくぼう",
      "すばやさ",
    ]) {
      await expect(
        page.getByRole("progressbar", { name, exact: true }),
      ).toHaveCount(1);
    }
  });
});
