import { useEffect, useState } from "react";

/**
 * Возвращает значение `value`, обновляющееся не чаще чем раз в `delayMs` после последнего изменения.
 */
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedValue(value), delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);

  return debouncedValue;
}
