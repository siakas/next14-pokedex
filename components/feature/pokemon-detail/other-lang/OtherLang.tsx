import { DataCard } from "@/components/feature/pokemon-detail/DataCard";
import { Heading } from "@/components/feature/pokemon-detail/Heading";
import { usePokemonDetailStore } from "@/store/pokemonDetailStore";
import Image from "next/image";

// 表示する言語の言語コードと、国旗アイコンの ID
const LANGUAGES = [
  { lang: "en", iconId: "aRiu1GGi6Aoe" },
  { lang: "de", iconId: "hTMPE6ntTofO" },
  { lang: "fr", iconId: "3muzEmi4dpD5" },
  { lang: "ko", iconId: "-_RS8ho736Fs" },
] as const;

export const OtherLang = () => {
  const { species } = usePokemonDetailStore((state) => ({
    species: state.species,
  }));

  if (!species) return null;

  const items = LANGUAGES.flatMap(({ lang, iconId }) => {
    const name = species.names.find((n) => n.language.name === lang)?.name;

    // 名前がない言語は、その行を表示しない
    if (!name) return [];

    return [{ lang, iconId, name }];
  });

  // どの言語の名前もない場合は、見出しごと表示しない
  if (items.length === 0) return null;

  return (
    <div className="w-full lg:w-2/6">
      <Heading>言語別の名称</Heading>
      <DataCard>
        <ul className="my-1 flex flex-col gap-2 text-sm">
          {items.map(({ lang, iconId, name }) => (
            <li key={lang} className="flex items-center gap-1">
              <Image
                src={`https://img.icons8.com/?size=256&id=${iconId}&format=png`}
                alt=""
                width={20}
                height={20}
              />
              {name}
            </li>
          ))}
        </ul>
      </DataCard>
    </div>
  );
};
