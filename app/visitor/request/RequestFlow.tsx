"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  TextInput,
  Select,
  DateTimeWindowPicker,
  ReviewSummary,
  Toast,
  AppShell,
  type DateTimeWindow,
} from "../../components";
import { getProfile, clearProfile, type Profile } from "../../lib/profile";
import { addRequest } from "../../lib/requests";
import { OFFICES, officeLabel } from "../../lib/offices";
import styles from "./RequestFlow.module.css";

type Step = "form" | "review";

export function RequestFlow() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [step, setStep] = useState<Step>("form");

  const [office, setOffice] = useState("");
  const [officeError, setOfficeError] = useState<string>();
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState<string>();
  const [window_, setWindow] = useState<DateTimeWindow | null>(null);
  const [windowError, setWindowError] = useState<string>();

  const [submitting, setSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    if (!p) {
      // Edge case from request-and-approval.md: no profile on file yet —
      // route to onboarding before a request can be started.
      router.replace("/onboarding?role=visitor");
    }
  }, [router]);

  function handleContinue() {
    let hasError = false;
    if (!office) {
      setOfficeError("Select the office you're visiting.");
      hasError = true;
    } else {
      setOfficeError(undefined);
    }
    if (!reason.trim()) {
      setReasonError("Tell us why you're visiting.");
      hasError = true;
    } else {
      setReasonError(undefined);
    }
    if (!window_) {
      setWindowError("Choose a date and time window for your visit.");
      hasError = true;
    } else {
      setWindowError(undefined);
    }
    if (hasError) return;
    setStep("review");
  }

  function handleSubmit() {
    if (!profile || !window_) return;
    setSubmitting(true);
    addRequest({
      office,
      reason: reason.trim(),
      date: window_.date,
      startTime: window_.startTime,
      endTime: window_.endTime,
      identityName: profile.name,
      identityPhotoDataUrl: profile.photoDataUrl,
    });
    setShowToast(true);
    window.setTimeout(() => {
      router.push("/visitor");
    }, 900);
  }

  if (profile === undefined) return null; // brief hydration gap while checking profile
  if (!profile) return null; // redirecting

  function handleSignOut() {
    clearProfile();
    router.push("/onboarding?role=visitor");
  }

  const windowLabel = window_
    ? new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(new Date(window_.date))
    : "";

  return (
    <AppShell
      variant="back"
      backLabel="Back"
      onBack={step === "review" ? () => setStep("form") : () => router.push("/visitor")}
      role="visitor"
      userName={profile.name}
      userPhotoDataUrl={profile.photoDataUrl}
      onSignOut={handleSignOut}
    >
      <main className={styles.page}>
      <div className={styles.card}>
        {step === "form" && (
          <section className={styles.step}>
            <h1 className={styles.title}>Request a permit</h1>
            <p className={styles.subtitle}>
              Tell us where you&apos;re going and when. Your identity is already
              on file from onboarding.
            </p>

            <Select
              label="Office"
              placeholder="Select an office"
              options={OFFICES}
              value={office}
              error={officeError}
              onChange={(e) => setOffice(e.target.value)}
            />

            <TextInput
              label="Reason for visit"
              multiline
              placeholder="e.g. Renewing my passport"
              value={reason}
              error={reasonError}
              onChange={(e) => setReason(e.target.value)}
            />

            <DateTimeWindowPicker
              label="Visit date and time"
              value={window_}
              error={windowError}
              onChange={setWindow}
            />

            <Button fullWidth onClick={handleContinue}>
              Continue
            </Button>
          </section>
        )}

        {step === "review" && window_ && (
          <section className={styles.step}>
            <h1 className={styles.title}>Review your request</h1>
            <p className={styles.subtitle}>
              Check the details below before submitting.
            </p>

            <ReviewSummary
              rows={[
                { label: "Office", value: officeLabel(office), onEdit: () => setStep("form") },
                { label: "Reason", value: reason, onEdit: () => setStep("form") },
                {
                  label: "Date & time",
                  value: `${windowLabel}, ${window_.startTime}–${window_.endTime}`,
                  onEdit: () => setStep("form"),
                },
                { label: "Identity", value: profile.name },
              ]}
            />

            <Button fullWidth loading={submitting} onClick={handleSubmit}>
              Submit request
            </Button>
          </section>
        )}
      </div>

      {showToast && (
        <div className={styles.toastAnchor}>
          <Toast tone="success" duration={0}>
            Request submitted — you&apos;ll see its status on your home screen.
          </Toast>
        </div>
      )}
      </main>
    </AppShell>
  );
}
