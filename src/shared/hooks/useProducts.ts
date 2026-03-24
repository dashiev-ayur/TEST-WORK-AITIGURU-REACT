import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import {
  getProducts,
  type GetProductsParams,
  type ProductsListResponse,
} from "@/shared/api/products";

export function useProducts(
  params: GetProductsParams = {},
  options?: Omit<
    UseQueryOptions<ProductsListResponse, Error, ProductsListResponse>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery<ProductsListResponse, Error>({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
    ...options,
  });
}
