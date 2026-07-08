import { StatusBadge } from "../StatusBadge/StatusBadge";
import styles from "./PermitCard.module.css";

export interface PermitCardProps {
  officeLabel: string;
  visitorName: string;
  photoDataUrl: string;
  /** Plain-language window, e.g. "Valid Tue 12 Aug, 10:00–12:00". */
  windowLabel: string;
  /** Reference code for gate lookup — stands in for a scannable QR in this demo. */
  referenceCode: string;
  state: "valid" | "expired" | "used";
}

const STATE_STATUS = {
  valid: "valid",
  expired: "expired",
  used: "used",
} as const;

const STATE_EXPLANATION: Record<PermitCardProps["state"], string | null> = {
  valid: null,
  expired: "This permit's window has passed. Request a new one to visit again.",
  used: "This permit has already been used for entry.",
};

/**
 * PermitCard — DESIGN.md §5 Permit Card (signature component).
 * The visitor-facing proof of permit — what Gate Security reads at a glance.
 */
export function PermitCard({
  officeLabel,
  visitorName,
  photoDataUrl,
  windowLabel,
  referenceCode,
  state,
}: PermitCardProps) {
  const explanation = STATE_EXPLANATION[state];

  return (
    <div className={`${styles.card} ${state !== "valid" ? styles.inactive : ""}`}>
      <span className={styles.office}>{officeLabel}</span>
      <span className={styles.name}>{visitorName}</span>

      {/* eslint-disable-next-line @next/next/no-img-element -- local/data-URL photo, not an optimizable remote asset */}
      <img src={photoDataUrl} alt={`${visitorName}'s identity photo`} className={styles.photo} />

      <span className={styles.window}>{windowLabel}</span>

      <StatusBadge status={STATE_STATUS[state]} />

      {explanation && <p className={styles.explanation}>{explanation}</p>}

      <div className={`${styles.codeBlock} ${state !== "valid" ? styles.codeMuted : ""}`}>
        <span className={styles.codeLabel}>Reference code</span>
        <span className={styles.code}>{referenceCode}</span>
      </div>
    </div>
  );
}
