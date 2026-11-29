import { expect, test } from "./fixtures/network";

// OS の配色の設定に結果が左右されないよう、ライトに固定する
test.use({ colorScheme: "light" });

test.describe("テーマの切り替え", () => {
  test("Dark・Light を選ぶと、html 要素の class が切り替わる", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Toggle theme" });

    await toggle.click();
    await page.getByRole("menuitem", { name: "Dark" }).click();
    await expect(html).toHaveClass(/\bdark\b/);

    await toggle.click();
    await page.getByRole("menuitem", { name: "Light" }).click();
    await expect(html).toHaveClass(/\blight\b/);
    await expect(html).not.toHaveClass(/\bdark\b/);
  });
});
