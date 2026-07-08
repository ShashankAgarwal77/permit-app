"use client";

import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { InlineError } from "../InlineError/InlineError";
import styles from "./Select.module.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  label: string;
  options: SelectOption[];
  /** Placeholder row shown when no value is selected. */
  placeholder?: string;
  helper?: ReactNode;
  error?: ReactNode;
}

/**
 * Select — DESIGN.md §5 Select / Dropdown.
 * Native control (no clipping, thumb-reachable on mobile) styled to match
 * TextInput, with a lucide chevron. Error uses the Danger ramp.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, placeholder, helper, error, className, value, defaultValue, ...rest },
  ref,
) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);
  const describedBy = hasError ? errorId : helper ? helperId : undefined;
  const isControlled = value !== undefined;

  const selectClass = [
    styles.select,
    hasError ? styles.selectError : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.control}>
        <select
          ref={ref}
          id={id}
          className={selectClass}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...(isControlled
            ? { value }
            : { defaultValue: defaultValue ?? (placeholder ? "" : undefined) })}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={20} className={styles.chevron} aria-hidden="true" />
      </div>

      {hasError ? (
        <InlineError id={errorId}>{error}</InlineError>
      ) : helper ? (
        <p id={helperId} className={styles.helper}>
          {helper}
        </p>
      ) : null}
    </div>
  );
});
