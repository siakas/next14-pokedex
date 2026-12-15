import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { POKEMON_TYPES, TYPE_NAMES } from "@/consts/pokemonTypes";
import { typesMapping } from "@/utils/translator";
import type { MultipliersObject } from "@/utils/weaknesses";

type Props = {
  weaknesses: MultipliersObject;
};

export const DamageDataList = ({ weaknesses }: Props) => {
  const renderRow = (multiplier: number) => (
    <TableRow className="even:bg-black-900">
      <TableCell className="w-20 font-bold">{`${multiplier}x`}</TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {TYPE_NAMES.map(
            (name) =>
              weaknesses[name] === multiplier && (
                <span
                  key={name}
                  className="text-shadow block w-[4.8rem] rounded py-1 text-center text-xs font-bold leading-normal text-white"
                  style={{ backgroundColor: POKEMON_TYPES[name].color }}
                >
                  {typesMapping[name]}
                </span>
              ),
          )}
        </div>
      </TableCell>
    </TableRow>
  );

  return (
    <Table>
      <TableBody>
        {renderRow(4)}
        {renderRow(2)}
        {renderRow(0.5)}
        {renderRow(0.25)}
        {renderRow(0)}
      </TableBody>
    </Table>
  );
};
