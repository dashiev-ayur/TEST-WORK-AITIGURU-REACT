import { IconRefresh } from "@/shared/icons";

type ProductTableRefetchButtonProps = {
  isFetching: boolean;
  onRefetch: () => void;
};

export default function ProductTableRefetchButton({
  isFetching,
  onRefetch,
}: ProductTableRefetchButtonProps) {
  return (
    <button
      type="button"
      aria-label="Обновить"
      disabled={isFetching}
      onClick={onRefetch}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-gray-50 text-gray-600 transition-colors hover:border-gray-400 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <IconRefresh
        className={`size-4 ${isFetching ? "animate-spin" : ""}`}
      />
    </button>
  );
}
