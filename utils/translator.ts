import { POKEMON_TYPES, type TypeName } from "@/consts/pokemonTypes";
import type { Pokemon, Species } from "@/types";

/** 能力値の名前（PokeAPI の stat.name） */
export type StatName = Pokemon["stats"][number]["stat"]["name"];

/** 成長の速さの名前（PokeAPI の growth_rate.name） */
export type GrowthRateName = Species["growth_rate"]["name"];

/** タマゴグループの名前（PokeAPI の egg_groups[].name） */
export type EggGroupName = Species["egg_groups"][number]["name"];

export const typesMapping = Object.fromEntries(
  Object.entries(POKEMON_TYPES).map(([name, { ja }]) => [name, ja]),
) as Record<TypeName, string>;

export const statsMapping: Record<StatName, string> = {
  attack: "こうげき",
  defense: "ぼうぎょ",
  hp: "HP",
  "special-attack": "とくこう",
  "special-defense": "とくぼう",
  speed: "すばやさ",
};

export const growthRateMapping: Record<GrowthRateName, string> = {
  fast: "早い",
  "fast-then-very-slow": "早い→遅い",
  medium: "標準",
  "medium-slow": "やや遅い",
  slow: "遅い",
  "slow-then-very-fast": "遅い→早い",
};

export const eggGroupMapping: Record<EggGroupName, string> = {
  bug: "虫",
  ditto: "メタモン",
  dragon: "ドラゴン",
  fairy: "妖精",
  flying: "飛行",
  ground: "陸上",
  humanshape: "人型",
  indeterminate: "不定形",
  mineral: "鉱物",
  monster: "怪獣",
  "no-eggs": "未発見",
  plant: "植物",
  water1: "水中 1",
  water2: "水中 2",
  water3: "水中 3",
};
