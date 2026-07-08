"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock } from "lucide-react";
import { Button, ReviewSummary, StatusBadge, PermitCard, AppShell } from "../../../components";
import { getRequest, type PermitRequest } from "../../../lib/requests";
import { officeLabel } from "../../../lib/offices";
import { getProfile, clearProfile, type Profile } from "../../../lib/profile";
import styles from "./RequestDetail.module.css";

const TIME_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function windowLabel(r: PermitRequest): string {
  return `Valid ${TIME_FORMAT.format(new Date(r.date))}, ${r.startTime}–${r.endTime}`;
}

export function RequestDetail({ id }: { id: string }) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [request, setRequest] = useState<PermitRequest | null | undefined>(undefined);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (!p) {
      router.replace("/onboarding?role=visitor");
      return;
    }
    setRequest(getRequest(id) ?? null);
  }, [id, router]);

  if (!profile || request === undefined) return null;

  function handleSignOut() {
    clearProfile();
    router.push("/onboarding?role=visitor");
  }

  return (
    <AppShell
      variant="back"
      onBack={() => router.push("/visitor")}
      role="visitor"
      userName={profile.name}
      userPhotoDataUrl={profile.photoDataUrl}
      onSignOut={handleSignOut}
    >
      <main className={styles.page}>
        <div className={styles.card}>
          {request === null && (
            <p className={styles.subtitle}>
              We couldn&apos;t find that request. It may have been submitted on a
              different device in this demo.
            </p>
          )}

          {request?.status === "approved" && (
            <PermitCard
              officeLabel={officeLabel(request.office)}
              visitorName={request.identityName}
              photoDataUrl={request.identityPhotoDataUrl}
              windowLabel={windowLabel(request)}
              referenceCode={request.id}
              state="valid"
            />
          )}

          {request?.status === "pending" && (
            <section className={styles.step}>
              <div className={styles.statusRow}>
                <StatusBadge status="pending" />
                <span className={styles.statusText}>
                  <Clock size={16} aria-hidden="true" />
                  Awaiting officer review
                </span>
              </div>
              <h1 className={styles.title}>Your request is pending</h1>
              <p className={styles.subtitle}>
                We&apos;ll notify you as soon as it&apos;s reviewed. Here&apos;s what
                was submitted.
              </p>
              <ReviewSummary
                rows={[
                  { label: "Office", value: officeLabel(request.office) },
                  { label: "Reason", value: request.reason },
                  { label: "Date & time", value: windowLabel(request) },
                  { label: "Identity", value: request.identityName },
                ]}
              />
            </section>
          )}

          {request?.status === "rejected" && (
            <section className={styles.step}>
              <div className={styles.statusRow}>
                <StatusBadge status="rejected" />
              </div>
              <h1 className={styles.title}>Request rejected</h1>
              <p className={styles.subtitle}>{request.rejectionReason}</p>
              <ReviewSummary
                rows={[
                  { label: "Office", value: officeLabel(request.office) },
                  { label: "Reason", value: request.reason },
                  { label: "Date & time", value: windowLabel(request) },
                ]}
              />
              <Button fullWidth onClick={() => router.push("/visitor/request")}>
                Submit a new request
              </Button>
            </section>
          )}
        </div>
      </main>
    </AppShell>
  );
}
