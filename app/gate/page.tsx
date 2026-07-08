"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ScanLine } from "lucide-react";
import { EmptyState, AppShell } from "../components";
import { getProfile, clearProfile, type Profile } from "../lib/profile";
import styles from "../role-landing.module.css";

/**
 * PLACEHOLDER landing screen — proves the onboarding → role hand-off works.
 * The real Gate Security scan screen is its own craft pass per
 * ai/product/workflows/gate-verification.md.
 */
export default function GateHome() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (!p) router.replace("/onboarding?role=gate");
  }, [router]);

  if (!profile) return null;

  function handleSignOut() {
    clearProfile();
    router.push("/onboarding?role=gate");
  }

  return (
    <AppShell
      variant="home"
      role="gate"
      userName={profile.name}
      userPhotoDataUrl={profile.photoDataUrl}
      onSignOut={handleSignOut}
    >
      <main className={styles.page}>
        <EmptyState
          icon={ScanLine}
          title="Ready to verify"
          description="Scan a visitor's permit or enter their code to check them in."
        />
      </main>
    </AppShell>
  );
}
