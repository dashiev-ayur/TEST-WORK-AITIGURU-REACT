import { PRODUCTS_TABLE_ID } from "@/shared/config/table";
import HeaderButtons from "@/widgets/HeaderButtons";
import ProductSearch from "@/widgets/ProductSearch";

const Header = () => {
  return (
    <header className="mb-4 flex h-[60px] w-full items-center gap-4 rounded-[10px] bg-white px-4 text-gray-800">
      <h1 className="w-[300px] shrink-0 text-left text-[18px] font-medium">Товары</h1>
      <div className="min-w-0 flex-1">
        <ProductSearch tableId={PRODUCTS_TABLE_ID} />
      </div>
      <HeaderButtons />
    </header>
  );
};

export default Header;
