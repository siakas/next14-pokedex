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
});
