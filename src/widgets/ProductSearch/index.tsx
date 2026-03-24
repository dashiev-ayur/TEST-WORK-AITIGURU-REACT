import { tableConfig } from "@/shared/config/table";
import { useDebounce } from "@/shared/hooks";
import { IconClear, IconSearch } from "@/shared/icons";
import { useTableStore } from "@/shared/stores";
import { useEffect, useState } from "react";

const SEARCH_DEBOUNCE_MS = tableConfig.products.searchDebounceMs;

type ProductSearchProps = {
  tableId: string;
  className?: string;
};

const ProductSearch = ({ tableId, className }: ProductSearchProps) => {
  const setSearchQuery = useTableStore((s) => s.setSearchQuery);
  const [localQuery, setLocalQuery] = useState(
    () =>
      useTableStore.getState().tables[tableId]?.searchQuery ?? "",
  );
  const debouncedQuery = useDebounce(localQuery, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    setSearchQuery(tableId, debouncedQuery);
  }, [debouncedQuery, setSearchQuery, tableId]);

  useEffect(() => {
    setLocalQuery(
      useTableStore.getState().tables[tableId]?.searchQuery ?? "",
    );
  }, [tableId]);

  const handleClear = () => {
    setLocalQuery("");
    setSearchQuery(tableId, "");
  };

  const hasQuery = localQuery.length > 0;

  return (
    <div className={className ? `relative w-full ${className}` : "relative w-full"}>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <IconSearch />
      </span>
      <input
        type="text"
        role="searchbox"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder="Поиск"
        autoComplete="off"
        aria-label="Поиск по товарам"
        className={`h-[32px] w-full rounded-[6px] bg-gray-100 pl-10 text-[14px] text-gray-800 placeholder:text-gray-400 line-height-[32px] ${
          hasQuery ? "pr-10" : "pr-3"
        }`}
      />
      {hasQuery ? (
        <button
          type="button"
          aria-label="Очистить поиск"
          onClick={handleClear}
          className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-600"
        >
          <IconClear className="size-[18px]" />
        </button>
      ) : null}
    </div>
  );
};

export default ProductSearch;
