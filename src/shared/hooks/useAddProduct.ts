import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct, type CreateProductInput } from "@/shared/api/products";

export function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateProductInput) => createProduct(input),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
