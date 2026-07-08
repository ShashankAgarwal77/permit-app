import { ChevronRight } from "lucide-react";
import { StatusBadge, type Status } from "../StatusBadge/StatusBadge";
import styles from "./ListItem.module.css";

export interface ListItemProps {
  title: string;
  subtitle: string;
  status: Status;
  /** Aging/overdue marker — a subtle leading dot, not a second badge. */
  overdue?: boolean;
  onClick?: () => void;
}

/**
 * ListItem — DESIGN.md §5 Request / Queue List Item.
 * Full-width row, not a card. Used for the Visitor's own request history
 * and (later) the Approving Officer's queue.
 */
export function ListItem({ title, subtitle, status, overdue, onClick }: ListItemProps) {
  return (
    <button type="button" className={styles.row} onClick={onClick}>
      {overdue && <span className={styles.overdueDot} aria-hidden="true" />}
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </span>
      <span className={styles.meta}>
        <StatusBadge status={status} />
        <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
      </span>
    </button>
  );
}
