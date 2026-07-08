import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import styles from "./InlineError.module.css";

export interface InlineErrorProps {
  id?: string;
  children: ReactNode;
}

/**
 * InlineError — DESIGN.md §5 Inline Error Message.
 * danger-700 text + AlertCircle glyph, announced politely to assistive tech.
 */
export function InlineError({ id, children }: InlineErrorProps) {
  return (
    <p id={id} className={styles.error} role="alert" aria-live="polite">
      <AlertCircle size={16} className={styles.icon} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
