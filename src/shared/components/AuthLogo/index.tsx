/** Круглый логотип с «волной» из семи столбцов */
export function AuthLogo() {
  const heights = [40, 65, 45, 90, 55, 75, 35];
  return (
    <div
      className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
      aria-hidden
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        className="text-neutral-900"
        fill="currentColor"
      >
        {heights.map((h, i) => {
          const x = 4 + i * 4.5;
          const barH = (h / 100) * 28;
          const y = 32 - barH;
          return <rect key={i} x={x} y={y} width="3" height={barH} rx="1" />;
        })}
      </svg>
    </div>
  );
}

export default AuthLogo;
