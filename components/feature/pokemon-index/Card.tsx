import { Spinner } from "@/components/feature/loading/Spinner";
import { POKEMON_TYPES } from "@/consts/pokemonTypes";
import { useGetPokemonNames } from "@/hooks/useGetPokemonNames";
import { cn } from "@/lib/utils";
import { typesMapping } from "@/utils/translator";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Props = {
  pokemonId: number;
};

export const Card = ({ pokemonId }: Props) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { pokemon, pokemonJaName, isLoading } = useGetPokemonNames(pokemonId);

  if (isLoading) {
    return (
      <div className="relative grid aspect-square w-full place-items-center rounded-lg bg-gray-200 text-inherit dark:bg-gray-700">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!pokemon || !pokemonJaName) return null;

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className="relative flex aspect-square w-full flex-col items-center justify-center rounded-lg bg-gray-200 text-center text-inherit transition-colors dark:bg-gray-700 dark:hover:bg-gray-600"
    >
      <span className="absolute right-1 top-1 text-xs font-semibold text-gray-400">
        #{pokemon.id.toString().padStart(4, "0")}
      </span>
      <Image
        src={pokemon.sprites.other["official-artwork"].front_default ?? ""}
        width={90}
        height={90}
        alt=""
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        className={cn(
          "transition-opacity duration-200",
          imageLoaded ? "opacity-100" : "opacity-0",
        )}
      />
      <p className="mt-3 text-sm font-bold">{pokemonJaName}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-1">
        {pokemon.types.map((type) => (
          <span
            key={type.slot}
            className="text-shadow block w-[4.6rem] max-w-full rounded py-1 text-center text-xs font-bold leading-normal text-white"
            // PokeAPI が 18 タイプ以外を返しても描画を止めない
            style={{ backgroundColor: POKEMON_TYPES[type.type.name]?.color }}
          >
            {typesMapping[type.type.name]}
          </span>
        ))}
      </div>
    </Link>
  );
};
