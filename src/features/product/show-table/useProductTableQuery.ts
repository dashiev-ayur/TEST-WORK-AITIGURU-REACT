import { type UseQueryOptions } from "@tanstack/react-query";
import type { SortingState } from "@tanstack/react-table";
import { useMemo } from "react";
import { mapDummyJsonToProduct } from "@/entities/product";
import type { ProductsListResponse } from "@/shared/api/products";
import { useProducts } from "@/shared/hooks";
import { tableConfig } from "@/shared/config/table";

export type UseProductTableQueryParams = {
  pageIndex: number;
  searchQuery: string;
  sorting: SortingState;
};

export function useProductTableQuery(
  params: UseProductTableQueryParams,
  options?: Omit<
    UseQueryOptions<ProductsListResponse, Error, ProductsListResponse>,
    "queryKey" | "queryFn"
  >,
) {
  const { pageSize, sortFieldByColumnId } = tableConfig.products;

  const sortParams = useMemo(() => {
    const first = params.sorting[0];
    if (!first) {
      return {};
    }
    const sortBy = sortFieldByColumnId[first.id];
    if (!sortBy) {
      return {};
    }
    return {
      sortBy,
      order: (first.desc ? "desc" : "asc") as "asc" | "desc",
    };
  }, [params.sorting, sortFieldByColumnId]);

  const searchParam = params.searchQuery.trim() || undefined;

  const queryParams = useMemo(
    () => ({
      limit: pageSize,
      skip: params.pageIndex * pageSize,
      ...(searchParam ? { q: searchParam } : {}),
      ...sortParams,
    }),
    [pageSize, params.pageIndex, searchParam, sortParams],
  );

  const query = useProducts(queryParams, options);

  const rows = useMemo(
    () => query.data?.products.map(mapDummyJsonToProduct) ?? [],
    [query.data],
  );

  const total = query.data?.total ?? 0;

  return { ...query, rows, total, pageSize };
}
