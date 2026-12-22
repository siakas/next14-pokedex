// TypeScript 6 では noUncheckedSideEffectImports が既定で有効になり、
// 型宣言のない CSS の副作用 import がエラーになる。Next.js の型宣言は
// next-env.d.ts 経由で読み込まれるが、CI のように next-env.d.ts が
// 生成されていない環境でも tsc が通るよう、ここで宣言する
declare module "*.css";
