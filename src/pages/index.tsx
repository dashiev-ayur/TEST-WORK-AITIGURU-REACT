/* eslint-disable react-refresh/only-export-components -- маршрут TanStack Router: экспорт Route и компонента страницы */
import { PRODUCTS_TABLE_ID } from "@/shared/config/table";
import { Layout } from "@/shared";
import { ProductTable } from "@/widgets";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { isAuthenticated } from "@/shared/stores/authStore";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw redirect({ to: "/auth" });
    }
  },
  component: Index,
});

function Index() {
  return (
    <Layout>
      <ProductTable tableId={PRODUCTS_TABLE_ID} />
    </Layout>
  );
}
