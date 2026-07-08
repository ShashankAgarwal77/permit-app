import type { ReactNode } from "react";
import styles from "./ReviewSummary.module.css";

export interface ReviewRow {
  label: string;
  value: ReactNode;
  onEdit?: () => void;
}

export interface ReviewSummaryProps {
  rows: ReviewRow[];
}

/**
 * ReviewSummary — DESIGN.md §5 Form Review Summary.
 * Read-only label/value recap with an optional inline Edit link per row.
 */
export function ReviewSummary({ rows }: ReviewSummaryProps) {
  return (
    <dl className={styles.summary}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <div className={styles.text}>
            <dt className={styles.label}>{row.label}</dt>
            <dd className={styles.value}>{row.value}</dd>
          </div>
          {row.onEdit && (
            <button type="button" className={styles.edit} onClick={row.onEdit}>
              Edit
            </button>
          )}
        </div>
      ))}
    </dl>
  );
}
