// Claude Code の PostToolUse フック：編集・作成したファイルに ESLint と Prettier を実行する。
// 対象の拡張子とコマンドは package.json の lint-staged の設定と対応させる。
// lint-staged の設定を変えたときは、このファイルの ESLINT_AND_PRETTIER と PRETTIER_ONLY も合わせて変える。
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// lint-staged の "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"]
const ESLINT_AND_PRETTIER = new Set([".js", ".jsx", ".ts", ".tsx"]);
// lint-staged の "*.{mjs,json,md,css,yaml,yml}": "prettier --write"
const PRETTIER_ONLY = new Set([
  ".mjs",
  ".json",
  ".md",
  ".css",
  ".yaml",
  ".yml",
]);

const projectDir = path.resolve(
  process.env.CLAUDE_PROJECT_DIR ??
    path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".."),
);

const readFilePath = () => {
  try {
    const input = JSON.parse(readFileSync(0, "utf8"));
    const filePath = input?.tool_input?.file_path;
    return typeof filePath === "string"
      ? path.resolve(projectDir, filePath)
      : null;
  } catch {
    return null;
  }
};

const filePath = readFilePath();
if (!filePath || !existsSync(filePath)) process.exit(0);

const relativePath = path.relative(projectDir, filePath);
if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
  process.exit(0);
}

const extension = path.extname(filePath).toLowerCase();
const runEslint = ESLINT_AND_PRETTIER.has(extension);
if (!runEslint && !PRETTIER_ONLY.has(extension)) process.exit(0);

const binPath = (name) => path.join(projectDir, "node_modules", ".bin", name);
const missing = [runEslint && "eslint", "prettier"].filter(
  (name) => name && !existsSync(binPath(name)),
);
if (missing.length > 0) {
  console.error(
    `format-and-lint: ${missing.join("・")} が見つからないため、フォーマットとリントを省きました（pnpm install を実行してください）`,
  );
  process.exit(0);
}

const failures = [];
const run = (name, args) => {
  const result = spawnSync(binPath(name), [...args, relativePath], {
    cwd: projectDir,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    const output = [result.stdout, result.stderr, result.error?.message]
      .filter(Boolean)
      .join("\n")
      .trim();
    failures.push(`$ ${name} ${args.join(" ")} ${relativePath}\n${output}`);
  }
};

// eslint --fix が失敗しても prettier --write は実行し、直せるものはすべて直してから残りのエラーを伝える
if (runEslint) run("eslint", ["--fix", "--no-warn-ignored"]);
run("prettier", ["--write", "--ignore-unknown", "--log-level", "warn"]);

if (failures.length > 0) {
  console.error(
    `${relativePath} に、自動で直せないフォーマット・リントのエラーがあります。修正してください。\n\n${failures.join("\n\n")}`,
  );
  process.exit(2);
}
