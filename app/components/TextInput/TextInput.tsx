"use client";

import { forwardRef, useId } from "react";
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";
import { InlineError } from "../InlineError/InlineError";
import styles from "./TextInput.module.css";

interface BaseProps {
  /** Visible label, always stacked above the field. */
  label: string;
  /** Helper text below the field (hidden when an error is shown). */
  helper?: ReactNode;
  /** Error message; when present, the field enters its error state. */
  error?: ReactNode;
  /** Render a textarea (e.g. rejection-reason) instead of an input. */
  multiline?: boolean;
}

export type TextInputProps = BaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id"> &
  Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows">;

/**
 * TextInput — DESIGN.md §5 Text Input & Rejection-Reason Input.
 * Label stacked above; helper/error below; error uses the Danger ramp.
 */
export const TextInput = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  TextInputProps
>(function TextInput(
  { label, helper, error, multiline = false, rows = 3, className, ...rest },
  ref,
) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  const describedBy = hasError ? errorId : helper ? helperId : undefined;

  const fieldClass = [
    styles.field,
    hasError ? styles.fieldError : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {multiline ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          id={id}
          rows={rows}
          className={fieldClass}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          id={id}
          className={fieldClass}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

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
