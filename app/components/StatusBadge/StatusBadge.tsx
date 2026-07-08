import { Clock, CheckCircle, XCircle } from "lucide-react";
import styles from "./StatusBadge.module.css";

/** Plain-language permit/request states (DESIGN.md §5 Status Badge). */
export type Status =
  | "submitted"
  | "pending"
  | "approved"
  | "valid"
  | "ready"
  | "rejected"
  | "invalid"
  | "expired"
  | "used";

const TONE: Record<Status, "neutral" | "positive" | "negative"> = {
  submitted: "neutral",
  pending: "neutral",
  approved: "positive",
  valid: "positive",
  ready: "positive",
  rejected: "negative",
  invalid: "negative",
  expired: "negative",
  used: "negative",
};

const LABEL: Record<Status, string> = {
  submitted: "Submitted",
  pending: "Pending",
  approved: "Approved",
  valid: "Valid",
  ready: "Ready",
  rejected: "Rejected",
  invalid: "Invalid",
  expired: "Expired",
  used: "Used",
};

const ICON = {
  neutral: Clock,
  positive: CheckCircle,
  negative: XCircle,
} as const;

export interface StatusBadgeProps {
  status: Status;
  /** Override the default plain-language label. */
  children?: string;
}

/**
 * StatusBadge — DESIGN.md §5 Status Badge / Pill.
 * Tone drives color: neutral (slate), positive (teal), negative (danger).
 * Meaning is carried by the word + icon, never color alone.
 */
export function StatusBadge({ status, children }: StatusBadgeProps) {
  const tone = TONE[status];
  const Icon = ICON[tone];
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      <Icon size={16} className={styles.icon} aria-hidden="true" />
      {children ?? LABEL[status]}
    </span>
  );
}
