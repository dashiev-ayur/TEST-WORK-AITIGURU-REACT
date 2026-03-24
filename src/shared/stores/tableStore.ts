import type { SortingState } from "@tanstack/react-table";
import { create } from "zustand";

/** Стабильная ссылка: в селекторах Zustand нельзя возвращать `?? []` — новый массив на каждом getSnapshot. */
export const EMPTY_SORTING: SortingState = [];

type TableSlice = {
  pageIndex: number;
  sorting: SortingState;
  searchQuery: string;
};

const emptySlice = (): TableSlice => ({
  pageIndex: 0,
  sorting: [],
  searchQuery: "",
});

type TableStoreState = {
  /** Состояние по ключу `tableId` (несколько независимых таблиц) */
  tables: Record<string, TableSlice>;
  setPageIndex: (tableId: string, pageIndex: number) => void;
  setSorting: (
    tableId: string,
    updater: SortingState | ((prev: SortingState) => SortingState),
  ) => void;
  setSearchQuery: (tableId: string, searchQuery: string) => void;
};

export const useTableStore = create<TableStoreState>((set) => ({
  tables: {},
  setPageIndex: (tableId, pageIndex) =>
    set((state) => ({
      tables: {
        ...state.tables,
        [tableId]: {
          ...(state.tables[tableId] ?? emptySlice()),
          pageIndex,
        },
      },
    })),
  setSorting: (tableId, updater) =>
    set((state) => {
      const prev = state.tables[tableId] ?? emptySlice();
      const sorting =
        typeof updater === "function" ? updater(prev.sorting) : updater;
      return {
        tables: {
          ...state.tables,
          [tableId]: { ...prev, sorting },
        },
      };
    }),
  setSearchQuery: (tableId, searchQuery) =>
    set((state) => ({
      tables: {
        ...state.tables,
        [tableId]: {
          ...(state.tables[tableId] ?? emptySlice()),
          searchQuery,
        },
      },
    })),
}));
