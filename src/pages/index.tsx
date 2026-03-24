/* eslint-disable react-refresh/only-export-components -- маршрут TanStack Router: экспорт Route и компонента страницы */
import { Header } from "@/widgets";
import { PRODUCTS_TABLE_ID } from "@/shared/config/table";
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
    <div className="bg-[#F5F5F5] flex flex-col min-h-screen w-full p-4">
      <Header />
      <main className="flex-1">
        <ProductTable tableId={PRODUCTS_TABLE_ID} />
      </main>
    </div>
  );
}
