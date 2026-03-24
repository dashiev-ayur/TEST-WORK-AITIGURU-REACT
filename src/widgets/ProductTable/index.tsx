import { ProgressBar } from "@/shared/components/ProgressBar";
import { Table, TablePagination, tableColumnVariant } from "@/shared/components/Table";
import { useProductTableQuery } from "@/shared";
import { useTableStore } from "@/shared/stores";
import AddProductDialog from "@/widgets/AddProductDialog";
import ProductTableOrderButton from "@/widgets/ProductTableOrderButton";
import ProductTableRefetchButton from "@/widgets/ProductTableRefetchButton";
import { columns } from "@/widgets/ProductTable/сolumns";

import {
  flexRender,
  getCoreRowModel,
  type RowSelectionState,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useRef, useState } from "react";

type ProductTableProps = {
  tableId: string;
};

const ProductTable = ({ tableId }: ProductTableProps) => {
  const pageIndex = useTableStore((s) => s.tables[tableId]?.pageIndex ?? 0);
  const setPageIndex = useTableStore((s) => s.setPageIndex);
  const sorting = useTableStore((s) => s.tables[tableId]?.sorting ?? []);
  const setSorting = useTableStore((s) => s.setSorting);
  const searchQuery = useTableStore((s) => s.tables[tableId]?.searchQuery ?? "");

  const {
    rows,
    total,
    pageSize,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useProductTableQuery({
    pageIndex,
    searchQuery,
    sorting,
  });

  const pageCount = total > 0 ? Math.ceil(total / pageSize) : 0;

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const skipResetPageOnMount = useRef(true);

  useEffect(() => {
    setRowSelection({});
  }, [pageIndex]);

  useEffect(() => {
    if (skipResetPageOnMount.current) {
      skipResetPageOnMount.current = false;
      return;
    }
    setPageIndex(tableId, 0);
  }, [sorting, searchQuery, setPageIndex, tableId]);

  const table = useReactTable({
    data: rows,
    columns,
    manualPagination: true,
    manualSorting: true,
    pageCount,
    state: {
      sorting,
      rowSelection,
      pagination: { pageIndex, pageSize },
    },
    enableRowSelection: true,
    onSortingChange: (updater) => setSorting(tableId, updater),
    onRowSelectionChange: setRowSelection,
    onPaginationChange: (updater) => {
      const prev = { pageIndex, pageSize };
      const next = typeof updater === "function" ? updater(prev) : updater;
      setPageIndex(tableId, next.pageIndex);
    },
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="">
      <Table.Card>
        <Table.Toolbar>
          <h2 className="text-base font-semibold text-gray-900">Все позиции</h2>
          <div className="flex items-center gap-2">
            <ProductTableRefetchButton
              isFetching={isFetching}
              onRefetch={() => {
                void refetch();
              }}
            />
            <ProductTableOrderButton tableId={tableId} />
            <AddProductDialog />
          </div>
        </Table.Toolbar>
        <Table.ScrollArea>
          {isError ? (
            <p className="px-4 py-8 text-center text-sm text-red-600">
              {error instanceof Error ? error.message : "Не удалось загрузить данные"}
            </p>
          ) : (
            <Table id={tableId}>
              <Table.Header>
                {table.getHeaderGroups().map((headerGroup) => (
                  <Table.Row
                    key={headerGroup.id}
                    header
                  >
                    {headerGroup.headers.map((header) => (
                      <Table.Head
                        key={header.id}
                        variant={tableColumnVariant(header.column.id)}
                        aria-sort={
                          header.column.getCanSort()
                            ? header.column.getIsSorted() === "asc"
                              ? "ascending"
                              : header.column.getIsSorted() === "desc"
                                ? "descending"
                                : "none"
                            : undefined
                        }
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </Table.Head>
                    ))}
                  </Table.Row>
                ))}
              </Table.Header>
              <Table.Body>
                {isPending ? (
                  <Table.Row>
                    <Table.Cell
                      colSpan={columns.length}
                      className="!py-10"
                    >
                      <ProgressBar />
                    </Table.Cell>
                  </Table.Row>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <Table.Row
                      key={row.id}
                      selected={row.getIsSelected()}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Table.Cell
                          key={cell.id}
                          variant={tableColumnVariant(cell.column.id)}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </Table.Cell>
                      ))}
                    </Table.Row>
                  ))
                )}
              </Table.Body>
            </Table>
          )}
        </Table.ScrollArea>
      </Table.Card>
      {!isError && (
        <TablePagination table={table} totalRowCount={total} />
      )}
    </div>
  );
};

export default ProductTable;
