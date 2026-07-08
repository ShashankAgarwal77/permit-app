"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { Button, EmptyState, ListItem, AppShell } from "../components";
import { getRequests, type PermitRequest } from "../lib/requests";
import { officeLabel } from "../lib/offices";
import { getProfile, clearProfile, type Profile } from "../lib/profile";
import styles from "../role-landing.module.css";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function subtitle(r: PermitRequest): string {
  return `${r.reason} — ${DATE_FORMAT.format(new Date(r.date))}, ${r.startTime}–${r.endTime}`;
}

export function VisitorHome() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [requests, setRequests] = useState<PermitRequest[] | null>(null);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (!p) {
      router.replace("/onboarding?role=visitor");
      return;
    }
    setRequests(getRequests());
  }, [router]);

  function handleSignOut() {
    clearProfile();
    router.push("/onboarding?role=visitor");
  }

  if (!profile) return null;

  return (
    <AppShell
      variant="home"
      role="visitor"
      userName={profile.name}
      userPhotoDataUrl={profile.photoDataUrl}
      onSignOut={handleSignOut}
    >
      <main className={styles.page}>
        <h1 className={styles.title}>Your Permits</h1>

        {requests === null ? null : requests.length === 0 ? (
          <EmptyState
            icon={Send}
            title="No requests yet"
            description="When you request an entry permit, it will appear here."
            action={<Button onClick={() => router.push("/visitor/request")}>Request a permit</Button>}
          />
        ) : (
          <div className={styles.list}>
            <div className={styles.listHeader}>
              <Button onClick={() => router.push("/visitor/request")}>Request a permit</Button>
            </div>
            {requests.map((r) => (
              <ListItem
                key={r.id}
                title={officeLabel(r.office)}
                subtitle={subtitle(r)}
                status={r.status}
                onClick={() => router.push(`/visitor/request/${r.id}`)}
              />
            ))}
          </div>
        )}
      </main>
    </AppShell>
  );
}
