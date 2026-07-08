import styles from "./StepIndicator.module.css";

export interface StepIndicatorProps {
  /** 1-indexed current step. */
  current: number;
  total: number;
  /** e.g. "Verify your phone" — shown after "Step N of Total". */
  label?: string;
}

/**
 * StepIndicator — DESIGN.md §5 Step Indicator.
 * Quiet text + dot progression. No progress bar, no percentage.
 */
export function StepIndicator({ current, total, label }: StepIndicatorProps) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.text}>
        Step {current} of {total}
        {label ? ` — ${label}` : ""}
      </p>
      <div className={styles.dots} role="presentation">
        {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
          <span
            key={step}
            className={`${styles.dot} ${step <= current ? styles.done : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
