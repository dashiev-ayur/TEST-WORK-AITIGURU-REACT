import { useId, type HTMLAttributes, type ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export type LabeledInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  type?: "text" | "password";
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  leftIcon: ReactNode;
  rightSlot?: ReactNode;
};

/** Поле с лейблом 18px и обводкой как на макете */
export function LabeledInput<T extends FieldValues>({
  control,
  name,
  label,
  type = "text",
  autoComplete,
  inputMode,
  leftIcon,
  rightSlot,
}: LabeledInputProps<T>) {
  const id = useId();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="w-full text-left">
          <label
            htmlFor={id}
            className="mb-2 block text-[18px] font-medium leading-[18px] text-neutral-600"
          >
            {label}
          </label>
          <div
            className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5 ${
              fieldState.invalid
                ? "border-red-400"
                : "border-neutral-200"
            }`}
          >
            <span className="shrink-0 text-neutral-400">{leftIcon}</span>
            <input
              id={id}
              type={type}
              autoComplete={autoComplete}
              inputMode={inputMode}
              aria-invalid={fieldState.invalid}
              className="min-w-0 flex-1 border-0 bg-transparent text-[16px] text-neutral-700 outline-none placeholder:text-neutral-400"
              {...field}
            />
            {rightSlot ? (
              <span className="flex shrink-0 items-center">{rightSlot}</span>
            ) : null}
          </div>
          {fieldState.error?.message ? (
            <p className="mt-1.5 text-left text-[13px] text-red-600">
              {fieldState.error.message}
            </p>
          ) : null}
        </div>
      )}
    />
  );
}

export default LabeledInput;
