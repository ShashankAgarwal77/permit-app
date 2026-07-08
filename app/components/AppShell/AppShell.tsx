"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, Menu, LogOut } from "lucide-react";
import styles from "./AppShell.module.css";

export type Role = "visitor" | "officer" | "gate";

const ROLE_LABEL: Record<Role, string> = {
  visitor: "Visitor",
  officer: "Approving Officer",
  gate: "Gate Security",
};

export interface AppShellProps {
  /** "home" shows the wordmark; "back" shows a Back affordance instead. */
  variant: "home" | "back";
  onBack?: () => void;
  backLabel?: string;
  role: Role;
  userName: string;
  userPhotoDataUrl?: string;
  onSignOut: () => void;
  children: ReactNode;
}

/**
 * AppShell — DESIGN.md §5 App Shell.
 * Sticky top bar (wordmark/back left, profile card right). At <640px the
 * profile card collapses to a hamburger that opens a bottom sheet — the
 * same mobile-overlay pattern Select/DateTimeWindowPicker already use.
 */
export function AppShell({
  variant,
  onBack,
  backLabel = "Back",
  role,
  userName,
  userPhotoDataUrl,
  onSignOut,
  children,
}: AppShellProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const initial = userName.trim().charAt(0).toUpperCase() || "?";

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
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

  function handleSignOut() {
    setOpen(false);
    onSignOut();
  }

  return (
    <div className={styles.root}>
      <header className={styles.bar}>
        <div className={styles.left}>
          {variant === "back" ? (
            <button type="button" className={styles.back} onClick={onBack}>
              <ArrowLeft size={16} aria-hidden="true" />
              {backLabel}
            </button>
          ) : (
            <span className={styles.wordmark}>Entry Permit</span>
          )}
        </div>

        <div className={styles.right} ref={wrapRef}>
          <button
            type="button"
            className={styles.profileCard}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={`Account menu for ${userName}`}
          >
            {userPhotoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- local/data-URL avatar
              <img src={userPhotoDataUrl} alt="" className={styles.avatar} />
            ) : (
              <span className={styles.avatarFallback} aria-hidden="true">
                {initial}
              </span>
            )}
            <span className={styles.userName}>{userName}</span>
          </button>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          {open && (
            <div className={styles.backdrop} onClick={() => setOpen(false)} aria-hidden="true" />
          )}

          {open && (
            <div className={styles.menu} role="menu">
              <div className={styles.menuHeader}>
                {userPhotoDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local/data-URL avatar
                  <img src={userPhotoDataUrl} alt="" className={styles.menuAvatar} />
                ) : (
                  <span className={styles.menuAvatarFallback} aria-hidden="true">
                    {initial}
                  </span>
                )}
                <span className={styles.menuInfo}>
                  <span className={styles.menuName}>{userName}</span>
                  <span className={styles.menuRole}>{ROLE_LABEL[role]}</span>
                </span>
              </div>
              <button
                type="button"
                className={styles.signOut}
                role="menuitem"
                onClick={handleSignOut}
              >
                <LogOut size={16} aria-hidden="true" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
