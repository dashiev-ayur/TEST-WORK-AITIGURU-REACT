import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { IconArrowDown, IconArrowUp, IconSort } from "@/shared/icons";
import { EMPTY_SORTING, useTableStore } from "@/shared/stores";
import { useCallback } from "react";

const SORTABLE_COLUMNS = [
  { id: "name", label: "Наименование" },
  { id: "vendor", label: "Вендор" },
  { id: "sku", label: "Артикул" },
  { id: "rating", label: "Оценка" },
  { id: "price", label: "Цена" },
] as const;

type ProductTableOrderButtonProps = {
  tableId: string;
};

export default function ProductTableOrderButton({
  tableId,
}: ProductTableOrderButtonProps) {
  const sorting = useTableStore(
    (s) => s.tables[tableId]?.sorting ?? EMPTY_SORTING,
  );
  const setSorting = useTableStore((s) => s.setSorting);
  const active = sorting[0];

  const handleSelectColumn = useCallback(
    (columnId: (typeof SORTABLE_COLUMNS)[number]["id"]) => {
      setSorting(tableId, (prev) => {
        const first = prev[0];
        if (first?.id === columnId) {
          if (!first.desc) {
            return [{ id: columnId, desc: true }];
          }
          return [];
        }
        return [{ id: columnId, desc: false }];
      });
    },
    [setSorting, tableId],
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Сортировка"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-50 text-gray-600 transition-colors hover:border-gray-400 hover:bg-gray-100"
        >
          <IconSort className="size-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent
          align="end"
          sideOffset={4}
          className="z-50 min-w-[14rem] rounded-md border border-gray-200 bg-white p-1 shadow-md"
        >
          {SORTABLE_COLUMNS.map((col) => {
            const isActive = active?.id === col.id;
            return (
              <DropdownMenuItem
                key={col.id}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-2 text-sm text-gray-900 outline-none select-none data-[highlighted]:bg-gray-100 ${
                  isActive
                    ? "bg-blue-50 font-medium text-blue-900 data-[highlighted]:bg-blue-100"
                    : ""
                }`}
                onSelect={() => handleSelectColumn(col.id)}
              >
                <span>{col.label}</span>
                {isActive && (
                  <span className="shrink-0 text-blue-700" aria-hidden>
                    {active.desc ? (
                      <IconArrowDown className="size-3.5" />
                    ) : (
                      <IconArrowUp className="size-3.5" />
                    )}
                  </span>
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenu>
  );
}
