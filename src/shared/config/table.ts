export const PRODUCTS_TABLE_ID = "PRODUCTS_TABLE" as const;

const productsSortFieldByColumnId: Record<string, string> = {
  name: "title",
  vendor: "brand",
  sku: "sku",
  rating: "rating",
  price: "price",
};

export const tableConfig = {
  products: {
    pageSize: 5,
    searchDebounceMs: 350,
    sortFieldByColumnId: productsSortFieldByColumnId,
  },
} as const;
