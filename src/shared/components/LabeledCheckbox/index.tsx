import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

const checkboxClassName =
  "h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded border border-neutral-300 bg-transparent transition-colors checked:border-neutral-900 checked:bg-neutral-900 checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M3%208l3%203%207-7%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] checked:bg-size-[12px_12px] checked:bg-center checked:bg-no-repeat focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/30 focus-visible:ring-offset-2";

export type LabeledCheckboxProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  className?: string;
};

export function LabeledCheckbox<T extends FieldValues>({
  control,
  name,
  label,
  className,
}: LabeledCheckboxProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="w-full text-left">
          <label
            className={`flex cursor-pointer items-center justify-start gap-2.5 text-left ${className ?? ""}`}
          >
            <input
              type="checkbox"
              checked={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              ref={field.ref}
              name={field.name}
              aria-invalid={fieldState.invalid}
              className={checkboxClassName}
            />
            <span className="text-[15px] text-neutral-400">{label}</span>
          </label>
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

export default LabeledCheckbox;
