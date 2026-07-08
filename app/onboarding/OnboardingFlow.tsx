"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  Button,
  TextInput,
  OTPInput,
  StepIndicator,
  PhotoUpload,
} from "../components";
import { saveProfile, fileToDataUrl } from "../lib/profile";
import styles from "./OnboardingFlow.module.css";

export type Role = "visitor" | "officer" | "gate";

const DEMO_OTP = "123456";
const RESEND_COOLDOWN_SECONDS = 30;

const ROLE_LABEL: Record<Role, string> = {
  visitor: "Visitor",
  officer: "Approving Officer",
  gate: "Gate Security",
};

type Step = 1 | 2 | 3;

function isValidPhone(value: string) {
  return /^\+?\d{10,13}$/.test(value.replace(/[\s-]/g, ""));
}

export function OnboardingFlow({ initialRole }: { initialRole: Role }) {
  const router = useRouter();
  const [role] = useState<Role>(initialRole);
  const [step, setStep] = useState<Step>(1);

  // Step 1 — phone
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string>();
  const [sendingOtp, setSendingOtp] = useState(false);

  // Step 2 — OTP
  const [otpError, setOtpError] = useState<string>();
  const [verifying, setVerifying] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [otpKey, setOtpKey] = useState(0); // remounts OTPInput on resend to clear boxes

  // Step 3 — profile
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string>();
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const cooldownTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (step !== 2) return;
    cooldownTimer.current = setInterval(() => {
      setResendCooldown((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => {
      if (cooldownTimer.current) clearInterval(cooldownTimer.current);
    };
  }, [step]);

  function handlePhoneSubmit() {
    if (!isValidPhone(phone)) {
      setPhoneError("Enter a valid phone number, e.g. +91 98765 43210.");
      return;
    }
    setPhoneError(undefined);
    setSendingOtp(true);
    // Simulated OTP dispatch.
    window.setTimeout(() => {
      setSendingOtp(false);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setStep(2);
    }, 600);
  }

  function handleOtpComplete(code: string) {
    setVerifying(true);
    setOtpError(undefined);
    window.setTimeout(() => {
      setVerifying(false);
      if (code === DEMO_OTP) {
        setStep(3);
      } else {
        setOtpError("Incorrect or expired code. Try again or resend.");
      }
    }, 500);
  }

  function handleResend() {
    if (resendCooldown > 0) return;
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
    setOtpError(undefined);
    setOtpKey((k) => k + 1);
  }

  async function handleProfileSubmit() {
    let hasError = false;
    if (!name.trim()) {
      setNameError("Enter your full name as it appears on your ID.");
      hasError = true;
    } else {
      setNameError(undefined);
    }
    if (!photoFile) {
      setPhotoError("Add a photo so it's on file for requests and gate checks.");
      hasError = true;
    } else {
      setPhotoError(undefined);
    }
    if (hasError || !photoFile) return;

    setSubmitting(true);
    const photoDataUrl = await fileToDataUrl(photoFile);
    saveProfile({ name: name.trim(), photoDataUrl });
    window.setTimeout(() => {
      router.push(`/${role}`);
    }, 500);
  }

  function goBack() {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        {step > 1 && (
          <button type="button" className={styles.back} onClick={goBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>
        )}

        <StepIndicator
          current={step}
          total={3}
          label={
            step === 1
              ? "Verify your phone"
              : step === 2
                ? "Enter the code"
                : "Complete your profile"
          }
        />

        {step === 1 && (
          <section className={styles.step}>
            <h1 className={styles.title}>Verify your phone</h1>
            <p className={styles.subtitle}>
              {`${ROLE_LABEL[role]} sign-in for Entry Permit. We'll text you a one-time code — no password to remember.`}
            </p>

            <TextInput
              label="Phone number"
              type="tel"
              inputMode="tel"
              placeholder="+91 98765 43210"
              helper="Used only to verify it's you and to send permit updates."
              value={phone}
              error={phoneError}
              onChange={(e) => setPhone(e.target.value)}
            />

            <Button fullWidth loading={sendingOtp} onClick={handlePhoneSubmit}>
              Send code
            </Button>
          </section>
        )}

        {step === 2 && (
          <section className={styles.step}>
            <h1 className={styles.title}>Enter the code</h1>
            <OTPInput
              key={otpKey}
              destination={phone}
              onComplete={handleOtpComplete}
              verifying={verifying}
              error={otpError}
              onResend={handleResend}
              resendCooldown={resendCooldown}
            />
            <p className={styles.demoHint}>Demo mode — use 123456.</p>
          </section>
        )}

        {step === 3 && (
          <section className={styles.step}>
            <h1 className={styles.title}>Complete your profile</h1>
            <p className={styles.subtitle}>
              This photo becomes your identity on file — used automatically for
              future requests and checked by Gate Security at entry. It&apos;s a
              government-ID-style photo, not a biometric scan.
            </p>

            <TextInput
              label="Full name"
              placeholder="As printed on your government ID"
              value={name}
              error={nameError}
              onChange={(e) => setName(e.target.value)}
            />

            <PhotoUpload
              label="Profile photo"
              helper="Take a clear photo or upload one matching your ID."
              error={photoError}
              onChange={(file) => setPhotoFile(file)}
            />

            <Button fullWidth loading={submitting} onClick={handleProfileSubmit}>
              Finish
            </Button>
          </section>
        )}
      </div>
    </main>
  );
}
