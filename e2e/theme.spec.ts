import { expect, test } from "./fixtures/network";

// OS の配色の設定に結果が左右されないよう、ライトに固定する
test.use({ colorScheme: "light" });

test.describe("テーマの切り替え", () => {
  test("ダーク・ライトを選ぶと、html 要素の class が切り替わる", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "テーマを切り替え" });

    await toggle.click();
    await page.getByRole("menuitem", { name: "ダーク" }).click();
    await expect(html).toHaveClass(/\bdark\b/);

    await toggle.click();
    await page.getByRole("menuitem", { name: "ライト" }).click();
    await expect(html).toHaveClass(/\blight\b/);
    await expect(html).not.toHaveClass(/\bdark\b/);
  });

  test("メニュー項目が「ライト」「ダーク」「システム」である", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "テーマを切り替え" }).click();

    await expect(page.getByRole("menuitem")).toHaveText([
      "ライト",
      "ダーク",
      "システム",
    ]);
  });
});
