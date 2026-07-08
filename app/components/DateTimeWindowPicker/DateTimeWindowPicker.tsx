"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { InlineError } from "../InlineError/InlineError";
import { Button } from "../Button/Button";
import styles from "./DateTimeWindowPicker.module.css";

export interface DateTimeWindow {
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
}

export interface DateTimeWindowPickerProps {
  label: string;
  value: DateTimeWindow | null;
  onChange: (value: DateTimeWindow) => void;
  error?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});
const SUMMARY_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function toISODate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function buildCalendarGrid(viewMonth: Date): Date[] {
  const firstOfMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(gridStart.getDate() - firstOfMonth.getDay());
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    return d;
  });
}

function formatSummary(value: DateTimeWindow): string {
  const [y, m, d] = value.date.split("-").map(Number);
  const dateLabel = SUMMARY_DATE_FORMAT.format(new Date(y, m - 1, d));
  return `Valid ${dateLabel}, ${value.startTime}–${value.endTime}`;
}

/**
 * DateTimeWindowPicker — DESIGN.md §5 Date/Time Window Picker.
 * Custom calendar + time-window popover (single day — permits are
 * single-visit). Anchored below the trigger; the surrounding form
 * containers never clip overflow, so no clipping mitigation is needed.
 */
export function DateTimeWindowPicker({
  label,
  value,
  onChange,
  error,
}: DateTimeWindowPickerProps) {
  const [open, setOpen] = useState(false);
  const today = startOfDay(new Date());
  const [viewMonth, setViewMonth] = useState(
    value ? new Date(value.date) : today,
  );
  const [pendingDate, setPendingDate] = useState<string | null>(
    value?.date ?? null,
  );
  const [startTime, setStartTime] = useState(value?.startTime ?? "10:00");
  const [endTime, setEndTime] = useState(value?.endTime ?? "11:00");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const hasError = Boolean(error);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function apply() {
    if (!pendingDate) return;
    onChange({ date: pendingDate, startTime, endTime });
    setOpen(false);
  }

  const grid = buildCalendarGrid(viewMonth);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <span className={styles.label}>{label}</span>

      <button
        type="button"
        className={`${styles.trigger} ${hasError ? styles.triggerError : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <Calendar size={20} className={styles.triggerIcon} aria-hidden="true" />
        <span className={value ? styles.triggerValue : styles.triggerPlaceholder}>
          {value ? formatSummary(value) : "Select date and time"}
        </span>
      </button>

      {hasError && <InlineError>{error}</InlineError>}

      {open && (
        <div className={styles.panel} role="dialog" aria-label="Choose date and time">
          <div className={styles.calendarHeader}>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Previous month"
              onClick={() =>
                setViewMonth(
                  (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1),
                )
              }
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <span className={styles.monthLabel}>{MONTH_FORMAT.format(viewMonth)}</span>
            <button
              type="button"
              className={styles.navButton}
              aria-label="Next month"
              onClick={() =>
                setViewMonth(
                  (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1),
                )
              }
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.weekdays}>
            {WEEKDAYS.map((w) => (
              <span key={w} className={styles.weekday}>
                {w}
              </span>
            ))}
          </div>

          <div className={styles.grid}>
            {grid.map((d) => {
              const iso = toISODate(d);
              const inMonth = d.getMonth() === viewMonth.getMonth();
              const isPast = d < today;
              const isSelected = iso === pendingDate;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isPast}
                  className={[
                    styles.day,
                    !inMonth ? styles.dayOutside : "",
                    isSelected ? styles.daySelected : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setPendingDate(iso)}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>

          <div className={styles.timeRow}>
            <label className={styles.timeField}>
              <span className={styles.timeLabel}>From</span>
              <input
                type="time"
                className={styles.timeInput}
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </label>
            <label className={styles.timeField}>
              <span className={styles.timeLabel}>Until</span>
              <input
                type="time"
                className={styles.timeInput}
                value={endTime}
                min={startTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </label>
          </div>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={apply} disabled={!pendingDate}>
              Apply
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
