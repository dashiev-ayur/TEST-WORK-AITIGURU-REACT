import { TableSortableColumnHeader } from "@/shared/components/Table";
import { IconMoreHorizontal, IconPlus } from "@/shared/icons";
import type { Product } from "@/shared/models/product";
import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<Product>();

function formatPriceRub(price: number) {
  const [intPart, decPart] = price.toFixed(2).split(".");
  return (
    <>
      {intPart}
      <span className="text-xs text-gray-400">,{decPart}</span>
    </>
  );
}

const tableCheckboxClass =
  "size-4 shrink-0 cursor-pointer rounded border border-gray-300 bg-transparent accent-blue-600";

export const columns = [
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <input
        type="checkbox"
        aria-label="Выбрать все"
        className={tableCheckboxClass}
        checked={table.getIsAllRowsSelected()}
        ref={(el) => {
          if (el) {
            el.indeterminate =
              table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected();
          }
        }}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        aria-label="Выбрать строку"
        className={tableCheckboxClass}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("name", {
    id: "name",
    header: ({ column }) => (
      <TableSortableColumnHeader column={column}>Наименование</TableSortableColumnHeader>
    ),
    cell: (info) => {
      const row = info.row.original;
      return (
        <div className="flex items-center gap-3">
          {row.image ? (
            <img
              src={row.image}
              alt=""
              className="h-10 w-10 shrink-0 rounded-md object-cover"
            />
          ) : (
            <div
              className="h-10 w-10 shrink-0 rounded-md bg-gray-200"
              aria-hidden
            />
          )}
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-semibold text-gray-900">
              {row.name}
            </span>
            <span className="text-xs text-gray-400">{row.category}</span>
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor("vendor", {
    id: "vendor",
    header: ({ column }) => (
      <TableSortableColumnHeader column={column}>Вендор</TableSortableColumnHeader>
    ),
    cell: (info) => (
      <span className="text-sm font-bold text-gray-900">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("sku", {
    id: "sku",
    header: ({ column }) => (
      <TableSortableColumnHeader column={column}>Артикул</TableSortableColumnHeader>
    ),
    cell: (info) => (
      <span className="text-sm text-gray-900">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("rating", {
    id: "rating",
    header: ({ column }) => (
      <TableSortableColumnHeader column={column}>Оценка</TableSortableColumnHeader>
    ),
    cell: (info) => {
      const r = info.getValue();
      const low = r < 3.5;
      const label =
        Number.isInteger(r) ? `${r}/5` : `${r.toFixed(1).replace(/\.0$/, "")}/5`;
      return (
        <span
          className={`text-sm ${low ? "text-red-500" : "text-gray-900"}`}
        >
          {label}
        </span>
      );
    },
  }),
  columnHelper.accessor("price", {
    id: "price",
    header: ({ column }) => (
      <TableSortableColumnHeader column={column}>Цена, ₽</TableSortableColumnHeader>
    ),
    cell: (info) => (
      <span className="text-sm text-gray-900">
        {formatPriceRub(info.getValue())}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: () => <span className="sr-only">Действия</span>,
    cell: () => (
      <div className="flex justify-end gap-2">
        <button
          type="button"
          aria-label="Добавить"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 p-1 text-white transition-colors hover:bg-blue-800"
        >
          <IconPlus className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Ещё"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 p-1 text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-600"
        >
          <IconMoreHorizontal className="size-4" />
        </button>
      </div>
    ),
    enableSorting: false,
  }),
];
