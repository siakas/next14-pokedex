import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { POKEMON_TYPES, TYPE_NAMES } from "@/consts/pokemonTypes";
import { typesMapping } from "@/utils/translator";
import type { MultipliersObject } from "@/utils/weaknesses";

type Props = {
  weaknesses: MultipliersObject;
};

/** テーブルに並べる倍率。上から順に表示する */
const MULTIPLIERS = [4, 2, 0.5, 0.25, 0] as const;

export const DamageDataList = ({ weaknesses }: Props) => {
  const renderRow = (multiplier: number) => {
    const names = TYPE_NAMES.filter((name) => weaknesses[name] === multiplier);

    // 該当するタイプがない倍率は、空の行を見せないよう描画しない
    if (names.length === 0) return null;

    return (
      <TableRow
        key={multiplier}
        className="even:bg-muted dark:even:bg-black-900"
      >
        <TableCell className="w-20 font-bold">{`${multiplier}x`}</TableCell>
        <TableCell>
          <div className="flex flex-wrap gap-1">
            {names.map((name) => (
              <span
                key={name}
                className="text-shadow block w-[4.8rem] rounded py-1 text-center text-xs font-bold leading-normal text-white"
                style={{ backgroundColor: POKEMON_TYPES[name].color }}
              >
                {typesMapping[name]}
              </span>
            ))}
          </div>
        </TableCell>
      </TableRow>
    );
  };

  return (
    <Table>
      <TableBody>{MULTIPLIERS.map(renderRow)}</TableBody>
    </Table>
  );
};
