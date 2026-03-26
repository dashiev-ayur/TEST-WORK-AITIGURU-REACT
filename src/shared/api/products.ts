import { http } from "@/shared/api/http";

// Продукт из DummyJSON Products API
// https://dummyjson.com/docs/products
export type DummyJsonProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  tags?: string[];
  brand?: string;
  sku?: string;
  thumbnail?: string;
  images?: string[];
  weight?: number;
};

export type ProductsListResponse = {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
};

/** Данные формы добавления (совпадает с полями AddProductDialog). */
export type CreateProductInput = {
  name: string;
  price: string;
  vendor: string;
  sku: string;
};

export type GetProductsParams = {
  // Поиск по названию и описанию (`GET /products/search`)
  q?: string;
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: "asc" | "desc";
  // Поля через запятую, например `title,price`
  select?: string;
};

// Постраничная выборка продуктов с опциональной сортировкой и поиском.
// https://dummyjson.com/docs/products
export async function getProducts(
  params: GetProductsParams = {},
): Promise<ProductsListResponse> {
  const trimmedQ = params.q?.trim();
  const isSearch = Boolean(trimmedQ);

  const query: Record<string, string | number> = {};
  if (params.limit !== undefined) {
    query.limit = params.limit;
  }
  if (params.skip !== undefined) {
    query.skip = params.skip;
  }
  if (params.sortBy) {
    query.sortBy = params.sortBy;
  }
  if (params.order) {
    query.order = params.order;
  }
  if (params.select) {
    query.select = params.select;
  }
  if (isSearch) {
    query.q = trimmedQ!;
  }

  const url = isSearch ? "/products/search" : "/products";
  const { data } = await http.get<ProductsListResponse>(url, { params: query });
  return data;
}

// Добавление продукта в DummyJSON Products API
// https://dummyjson.com/docs/products#products-add
export async function createProduct(
  input: CreateProductInput,
): Promise<DummyJsonProduct> {

  await new Promise((resolve) => setTimeout(resolve, 1000));
  throw new Error("Создание продукта временно отключено! Попробуйте позже.");
  //
  // const price = Number(input.price.replace(",", "."));
  // const { data } = await http.post<DummyJsonProduct>("/products/add", {
  //   title: input.name.trim(),
  //   price,
  //   brand: input.vendor.trim(),
  //   sku: input.sku.trim(),
  // });
  // return data;
}
