import { test as base, expect } from "@playwright/test";
import {
  POKEAPI_BASE_URL,
  resolvePokeApi,
} from "../../tests/mocks/pokeapi/resolvePokeApi";

/**
 * /_next/image に返す 1×1 の透明な PNG
 *
 * next/image の画像は、Next.js のサーバーが raw.githubusercontent.com などから取得するため、
 * ブラウザからの /_next/image へのリクエストに、この画像を返して外部へのアクセスを止める
 */
const PIXEL_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);

/** テストのサーバー（next start）のホスト名 */
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);

type NetworkFixtures = {
  /** ネットワークの差し替え。すべてのテストで自動で使う */
  mockNetwork: void;
};

/**
 * ブラウザからのリクエストを差し替えた test
 *
 * - PokeAPI：tests/mocks/pokeapi/ の resolvePokeApi で応答する（単体テストと同じフィクスチャ）
 * - /_next/image：1×1 の PNG で応答する
 * - それ以外の localhost 以外へのリクエスト：route.abort() で止め、テストの後に失敗にする
 *
 * spec では @playwright/test ではなく、このファイルから test と expect を import する
 */
export const test = base.extend<NetworkFixtures>({
  mockNetwork: [
    async ({ context }, use) => {
      const unhandledUrls: string[] = [];

      // Playwright は後に登録した route を先に試すため、最も広い条件から登録する
      await context.route("**/*", async (route) => {
        const url = new URL(route.request().url());
        if (LOCAL_HOSTNAMES.has(url.hostname)) {
          await route.continue();
          return;
        }
        unhandledUrls.push(url.href);
        await route.abort();
      });

      await context.route("**/_next/image**", (route) =>
        route.fulfill({ contentType: "image/png", body: PIXEL_PNG }),
      );

      await context.route(`${POKEAPI_BASE_URL}/**`, (route) => {
        const { status, body } = resolvePokeApi(new URL(route.request().url()));
        // ブラウザは別オリジンへのリクエストとして扱うため、実際の PokeAPI と同じく CORS を許可する
        const headers = { "access-control-allow-origin": "*" };
        return status === 200
          ? route.fulfill({ headers, json: body })
          : route.fulfill({ headers, status, body: String(body) });
      });

      await use();

      expect(
        unhandledUrls,
        "差し替えていない外部へのリクエストがありました",
      ).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
