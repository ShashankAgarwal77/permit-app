import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps {
  /** lucide icon component (defaults to Inbox). */
  icon?: LucideIcon;
  title: string;
  description?: ReactNode;
  /** Optional single action (usually a Button). */
  action?: ReactNode;
}

/**
 * EmptyState — DESIGN.md §5 Empty State.
 * Calm, centered, no illustration flourish. One optional action.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <Icon size={24} className={styles.icon} aria-hidden="true" />
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
