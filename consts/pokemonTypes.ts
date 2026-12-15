/**
 * ポケモンの 18 タイプの日本語名と色
 *
 * タイプに関する定義はここに集約し、型・訳語・色はここから導出する。
 * 並び順は、弱点の表でタイプを並べる順にあたるため、入れ替えない。
 */
export const POKEMON_TYPES = {
  normal: { ja: "ノーマル", color: "#999" },
  fire: { ja: "ほのお", color: "#fe612d" },
  water: { ja: "みず", color: "#2a91ff" },
  electric: { ja: "でんき", color: "#f8d030" },
  grass: { ja: "くさ", color: "#42bf25" },
  ice: { ja: "こおり", color: "#43d8ff" },
  fighting: { ja: "かくとう", color: "#ffa202" },
  poison: { ja: "どく", color: "#984ecf" },
  ground: { ja: "じめん", color: "#ab793b" },
  flying: { ja: "ひこう", color: "#96c9ff" },
  psychic: { ja: "エスパー", color: "#ff6380" },
  bug: { ja: "むし", color: "#9fa525" },
  rock: { ja: "いわ", color: "#bcb889" },
  ghost: { ja: "ゴースト", color: "#6e4570" },
  dragon: { ja: "ドラゴン", color: "#5462d5" },
  dark: { ja: "あく", color: "#4f4648" },
  steel: { ja: "はがね", color: "#6baed3" },
  fairy: { ja: "フェアリー", color: "#ffb1ff" },
} as const satisfies Record<string, { ja: string; color: string }>;

/** ポケモンのタイプ名 */
export type TypeName = keyof typeof POKEMON_TYPES;

/** タイプ名の一覧（POKEMON_TYPES の定義順） */
export const TYPE_NAMES = Object.keys(POKEMON_TYPES) as readonly TypeName[];
