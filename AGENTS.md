<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 変更を検証する手順

変更のあとは、次の順に実行し、すべて終了コード 0 で終わることを確かめます。テストの方針と書き方の規約は `docs/testing/test-plan.md` を参照してください。

1. 静的解析：`pnpm lint`・`pnpm exec tsc --noEmit`・`pnpm format:check`
2. テスト：`pnpm test`
3. E2E テスト（下の表の「いつ実行するか」に当たるとき）：`pnpm test:e2e`

| コマンド                                                   | 内容                                                                 | 実行時間の目安          | いつ実行するか                                                                 |
| ---------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------ |
| `pnpm lint`・`pnpm exec tsc --noEmit`・`pnpm format:check` | 静的解析                                                             | 30 秒以内               | すべての変更のあと                                                             |
| `pnpm test:unit`                                           | 単体テスト（`vitest run --project unit`）                            | 10 秒以内               | `utils/`・`lib/`・`store/` を変えたとき                                        |
| `pnpm test`                                                | すべての Vitest のテスト（`vitest run`）                             | 60 秒以内               | すべての変更のあと                                                             |
| `pnpm test:e2e`                                            | E2E テスト（`playwright test`。`next build` と `next start` を含む） | ビルドを含めて 3 分以内 | `pages/`・`components/`・`hooks/`・`store/`・依存関係を変えたとき、PR を作る前 |

- テストは PokeAPI にアクセスしません。MSW が `tests/mocks/pokeapi/` の `resolvePokeApi` で応答し、差し替えていないリクエストはテストの失敗になります
- テストのファイルは `tests/unit/` の下に、対象のパスを写して置きます（例：`tests/unit/utils/weaknesses.test.ts`）。PokeAPI のデータは `tests/fixtures/pokeapi/` のフィクスチャを使います
- E2E テストは `e2e/` に置き、`@playwright/test` ではなく `e2e/fixtures/network.ts` から `test`・`expect` を import します。PokeAPI には `resolvePokeApi`、`/_next/image` には 1×1 の PNG が応答し、それ以外の `localhost` 以外へのリクエストはテストの失敗になります。初めて実行する前に、`pnpm exec playwright install chromium` でブラウザを入れます
- watch のモードでは実行しません。人が監視しながら書くときは、`pnpm exec vitest` を直接使います

## 編集のたびに実行されるフォーマットとリント

Claude Code では、ファイルを編集・作成するたびに、`.claude/settings.json` の `PostToolUse` のフックが `.claude/hooks/format-and-lint.mjs` を実行します。編集したファイルにだけ、コミット時の lint-staged と同じ処理を行います。

| 拡張子                                    | 実行するコマンド                    |
| ----------------------------------------- | ----------------------------------- |
| `js`・`jsx`・`ts`・`tsx`                  | `eslint --fix` → `prettier --write` |
| `mjs`・`json`・`md`・`css`・`yaml`・`yml` | `prettier --write`                  |

- `eslint --fix` で直せないエラーが残ると、フックは終了コード 2 で終わり、ESLint の出力が Claude Code に伝わります。伝えられたエラーは、作業を続ける前に直します
- フックはファイルを書き換えるため、編集のあとにファイルの内容が変わることがあります
- `package.json` の `lint-staged` の設定を変えたときは、`.claude/hooks/format-and-lint.mjs` の拡張子の一覧とコマンドも合わせて変えます
