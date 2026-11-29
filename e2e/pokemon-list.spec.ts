import { expect, test } from "./fixtures/network";

// フィクスチャにあるポケモンは 1 フシギダネ・6 リザードン・92 ゴースだけで、
// それ以外の ID は PokeAPI のモックが 404 を返すため、カードは表示されない

test.describe("ポケモン一覧", () => {
  test("トップページを開くと、ポケモンのカードが詳細へのリンクとして表示される", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("link", { name: /フシギダネ/ }),
    ).toHaveAttribute("href", "/pokemon/1");
    await expect(
      page.getByRole("link", { name: /リザードン/ }),
    ).toHaveAttribute("href", "/pokemon/6");
  });

  test("ページを送ると、URL の page クエリと表示されるポケモンが変わる", async ({
    page,
  }) => {
    await page.goto("/?page=3");
    await expect(page.getByRole("link", { name: /ゴース/ })).toHaveCount(0);

    await page.getByRole("button", { name: "次の30件" }).click();

    await expect(page).toHaveURL("/?page=4");
    await expect(page.getByRole("link", { name: /ゴース/ })).toBeVisible();
  });

  test("カードを押すと、そのポケモンの詳細ページに移る", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: /リザードン/ }).click();

    await expect(page).toHaveURL("/pokemon/6");
    await expect(
      page.getByRole("heading", { name: "リザードン" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "かえんポケモン" }),
    ).toBeVisible();
  });
});
