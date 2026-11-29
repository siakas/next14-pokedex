import { expect, test } from "./fixtures/network";

// 不正・存在しない ID の詳細ページの 404 は #19 の範囲のため、ここでは扱わない

test.describe("存在しないページ", () => {
  test("存在しないパスを開くと、ステータス 404 で 404 ページが表示される", async ({
    page,
  }) => {
    const response = await page.goto("/this-page-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "This page could not be found." }),
    ).toBeVisible();
  });
});
