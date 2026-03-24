import type { HTMLAttributes } from "react";

import styles from "./ProgressBar.module.css";

export type ProgressBarProps = {
  /** Неопределённая длительность (ползунок туда-сюда) */
  indeterminate?: boolean;
  /** 0–100; если задано — полоска фиксированной длины */
  value?: number;
} & Omit<HTMLAttributes<HTMLDivElement>, "role">;

export function ProgressBar({
  indeterminate = true,
  value,
  className = "",
  ...rest
}: ProgressBarProps) {
  const determinate = value !== undefined;
  const clamped =
    value !== undefined ? Math.min(100, Math.max(0, value)) : 0;
  const showIndeterminate = !determinate && indeterminate;

  const trackClass = [styles.track, className].filter(Boolean).join(" ");

  return (
    <div
      role="progressbar"
      aria-busy={showIndeterminate}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={determinate ? clamped : undefined}
      aria-label={determinate ? "Прогресс" : showIndeterminate ? "Загрузка" : undefined}
      className={trackClass}
      {...rest}
    >
      {determinate ? (
        <div
          className={styles.fill}
          style={{ width: `${clamped}%` }}
        />
      ) : showIndeterminate ? (
        <div className={styles.indeterminateWrap}>
          <div className={styles.indeterminateBar} />
        </div>
      ) : null}
    </div>
  );
}
