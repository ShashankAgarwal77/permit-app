"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. Only one `primary` per screen (One Signal Rule). */
  variant?: Variant;
  /** Stretch to the full width of the container (default on mobile forms). */
  fullWidth?: boolean;
  /** Show a spinner and block interaction without collapsing width. */
  loading?: boolean;
  /** Optional leading icon (lucide, 20px). Hidden while loading. */
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Button — DESIGN.md §5 Buttons.
 * Primary: teal-600 fill / hover teal-700. Secondary: bordered, transparent.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    fullWidth = false,
    loading = false,
    icon,
    children,
    className,
    disabled,
    type = "button",
    ...rest
  },
  ref,
) {
  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : "",
    loading ? styles.loading : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && (
        <Loader2 size={20} className={styles.spinner} aria-hidden="true" />
      )}
      {!loading && icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{children}</span>
    </button>
  );
});
