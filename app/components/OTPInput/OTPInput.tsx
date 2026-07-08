"use client";

import { useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";
import { InlineError } from "../InlineError/InlineError";
import styles from "./OTPInput.module.css";

const LENGTH = 6;

export interface OTPInputProps {
  /** Where the code was sent, for the instruction line, e.g. "+91 9XXXXXXXXX". */
  destination: string;
  /** Called with the full code once all boxes are filled. */
  onComplete: (code: string) => void;
  /** True while the code is being verified — boxes dim and lock. */
  verifying?: boolean;
  /** Error message; when present, boxes show the error state. */
  error?: string;
  onResend: () => void;
  /** Seconds remaining before Resend is enabled again. 0 = enabled. */
  resendCooldown?: number;
}

/**
 * OTPInput — DESIGN.md §5 OTP Input.
 * Six single-digit boxes, auto-advance, backspace-to-previous, paste-fills-all.
 */
export function OTPInput({
  destination,
  onComplete,
  verifying = false,
  error,
  onResend,
  resendCooldown = 0,
}: OTPInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const hasError = Boolean(error);

  function commit(next: string[]) {
    setDigits(next);
    if (next.every((d) => d !== "")) {
      onComplete(next.join(""));
    }
  }

  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    commit(next);
    if (digit && index < LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    e.preventDefault();
    const next = Array(LENGTH)
      .fill("")
      .map((_, i) => pasted[i] ?? "");
    commit(next);
    const lastFilled = Math.min(pasted.length, LENGTH) - 1;
    inputs.current[Math.max(lastFilled, 0)]?.focus();
  }

  return (
    <div className={styles.wrapper}>
      <p className={styles.instruction}>
        Enter the 6-digit code sent to {destination}
      </p>

      <div
        className={`${styles.boxes} ${hasError ? styles.boxesError : ""} ${
          verifying ? styles.boxesVerifying : ""
        }`}
      >
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={1}
            className={styles.box}
            value={digit}
            disabled={verifying}
            aria-label={`Digit ${i + 1} of ${LENGTH}`}
            aria-invalid={hasError || undefined}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
          />
        ))}
      </div>

      {hasError && <InlineError>{error}</InlineError>}

      <button
        type="button"
        className={styles.resend}
        onClick={onResend}
        disabled={resendCooldown > 0}
      >
        {resendCooldown > 0
          ? `Resend in 0:${String(resendCooldown).padStart(2, "0")}`
          : "Resend code"}
      </button>
    </div>
  );
}
