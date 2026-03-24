type IconSlidersVerticalProps = {
  className?: string;
};

export function IconSlidersVertical({ className }: IconSlidersVerticalProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 21v-7" />
      <path d="M4 10V3" />
      <path d="M12 21v-9" />
      <path d="M12 8V3" />
      <path d="M20 21v-5" />
      <path d="M20 12V3" />
      <path d="M2 12h4" />
      <path d="M10 8h4" />
      <path d="M18 16h4" />
    </svg>
  );
}
