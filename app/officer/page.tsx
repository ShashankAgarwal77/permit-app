"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Inbox } from "lucide-react";
import { EmptyState, AppShell } from "../components";
import { getProfile, clearProfile, type Profile } from "../lib/profile";
import styles from "../role-landing.module.css";

/**
 * PLACEHOLDER landing screen — proves the onboarding → role hand-off works.
 * The real Officer queue is its own craft pass per
 * ai/product/workflows/request-and-approval.md.
 */
export default function OfficerHome() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (!p) router.replace("/onboarding?role=officer");
  }, [router]);

  if (!profile) return null;

  function handleSignOut() {
    clearProfile();
    router.push("/onboarding?role=officer");
  }

  return (
    <AppShell
      variant="home"
      role="officer"
      userName={profile.name}
      userPhotoDataUrl={profile.photoDataUrl}
      onSignOut={handleSignOut}
    >
      <main className={styles.page}>
        <EmptyState
          icon={Inbox}
          title="No pending requests"
          description="When a visitor submits a request, it will appear here for review."
        />
      </main>
    </AppShell>
  );
}
