import type { DummyJsonProduct } from "@/shared/api/products";

export type Product = {
  id: string;
  name: string;
  category: string;
  image?: string | null;
  vendor: string;
  sku: string;
  rating: number;
  price: number;
};

export function mapDummyJsonToProduct(p: DummyJsonProduct): Product {
  return {
    id: String(p.id),
    name: p.title,
    category: p.category,
    image: p.thumbnail ?? null,
    vendor: p.brand ?? "—",
    sku: p.sku ?? "",
    rating: p.rating ?? 0,
    price: p.price,
  };
}
