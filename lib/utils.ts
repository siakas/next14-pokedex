import { LIMIT_OPTIONS } from "@/consts/limit";
import type { Limit } from "@/store/pokemonListStore";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 表示件数の型をガード */
export const isValidLimit = (value: number): value is Limit => {
  return LIMIT_OPTIONS.includes(value as Limit);
};
