import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> & {
  variant?: "primary" | "secondary";
  /** md — компактная кнопка; lg — полноширинная CTA (как бывший PrimaryButton) */
  size?: "md" | "lg";
  /** Иконка слева от текста или единственное содержимое при отсутствии children */
  icon?: ReactNode;
  /**
   * default — обычные горизонтальные отступы для кнопки с текстом;
   * none — без дополнительного px (квадрат под иконку, та же высота что у primary)
   */
  paddingX?: "default" | "none";
  type?: "button" | "submit";
};

const mdBaseClass =
  "inline-flex shrink-0 items-center justify-center gap-1.5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50";

const lgBaseClass =
  "inline-flex w-full shrink-0 items-center justify-center gap-1.5 text-base font-semibold shadow-sm transition disabled:pointer-events-none disabled:opacity-60";

const mdVariantClass: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "rounded-lg bg-blue-700 text-white hover:bg-blue-800 [&_svg]:text-white",
  secondary:
    "rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 [&_svg]:text-gray-600",
};

const lgVariantClass: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] active:bg-[#1e40af] [&_svg]:text-white",
  secondary:
    "rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100 [&_svg]:text-gray-600",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  paddingX = "default",
  className = "",
  type = "button",
  ...rest
}: ButtonProps) {
  const isLg = size === "lg";
  const baseClass = isLg ? lgBaseClass : mdBaseClass;
  const variantClass = isLg ? lgVariantClass[variant] : mdVariantClass[variant];

  let paddingClass: string;
  if (isLg) {
    paddingClass = "py-3.5";
  } else if (paddingX === "none") {
    paddingClass = "size-9 p-0";
  } else {
    paddingClass = "px-4 py-2";
  }

  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${paddingClass} ${className}`.trim()}
      {...rest}
    >
      {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
      {children}
    </button>
  );
}

export default Button;
