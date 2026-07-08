"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CheckCircle, X } from "lucide-react";
import styles from "./Toast.module.css";

export interface ToastProps {
  children: ReactNode;
  /** "success" shows a teal accent + check glyph; "neutral" is plain. */
  tone?: "neutral" | "success";
  /** Auto-dismiss after this many ms. Set 0 to disable. Default 4000. */
  duration?: number;
  onDismiss?: () => void;
}

/**
 * Toast — DESIGN.md §5 Toast / Confirmation.
 * Floating (shadow-float), auto-dismissing, non-blocking. Crossfades under
 * reduced motion (the slide is suppressed by globals.css).
 */
export function Toast({
  children,
  tone = "neutral",
  duration = 4000,
  onDismiss,
}: ToastProps) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (duration <= 0) return;
    timer.current = setTimeout(() => setLeaving(true), duration);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [duration]);

  function handleAnimationEnd() {
    if (leaving) onDismiss?.();
  }

  return (
    <div
      className={`${styles.toast} ${styles[tone]} ${leaving ? styles.leaving : ""}`}
      role="status"
      aria-live="polite"
      onAnimationEnd={handleAnimationEnd}
    >
      {tone === "success" && (
        <CheckCircle size={20} className={styles.icon} aria-hidden="true" />
      )}
      <span className={styles.message}>{children}</span>
      <button
        type="button"
        className={styles.dismiss}
        onClick={() => setLeaving(true)}
        aria-label="Dismiss"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
