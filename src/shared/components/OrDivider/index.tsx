/** Разделитель с «или» по центру */
export function OrDivider() {
  return (
    <div className="relative my-6 flex items-center">
      <div className="h-px w-full bg-neutral-200" />
      <span className="absolute left-1/2 -translate-x-1/2 bg-white px-3 text-[13px] text-neutral-400">
        или
      </span>
    </div>
  );
}

export default OrDivider;
