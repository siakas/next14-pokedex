import { expect, test } from "./fixtures/network";

test.describe("ポケモン詳細", () => {
  test("「一覧へ戻る」を押すと、詳細に移る前のページ番号の一覧に戻る", async ({
    page,
  }) => {
    await page.goto("/?page=4");
    await page.getByRole("link", { name: /ゴース/ }).click();
    await expect(page).toHaveURL("/pokemon/92");

    await page.getByRole("link", { name: "一覧へ戻る" }).click();

    await expect(page).toHaveURL("/?page=4");
    await expect(page.getByRole("link", { name: /ゴース/ })).toBeVisible();
  });

  test("タイプ相性の表には、該当するタイプのある倍率の行だけが表示される", async ({
    page,
  }) => {
    // 1 列目が倍率（4x など）のセルを持つ表を、タイプ相性の表とみなす
    const multiplierCells = page
      .locator("table", {
        has: page.getByRole("cell", { name: /^[\d.]+x$/ }),
      })
      .locator("tr > td:first-child");

    await page.goto("/pokemon/6");
    await expect(multiplierCells).toHaveText([
      "4x",
      "2x",
      "0.5x",
      "0.25x",
      "0x",
    ]);

    // フシギダネには 4x と 0x のタイプがない
    await page.goto("/pokemon/1");
    await expect(multiplierCells).toHaveText(["2x", "0.5x", "0.25x"]);
  });
});
