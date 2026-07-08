"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Camera, Upload, RotateCcw } from "lucide-react";
import { InlineError } from "../InlineError/InlineError";
import { Button } from "../Button/Button";
import styles from "./PhotoUpload.module.css";

export interface PhotoUploadProps {
  label: string;
  /** Helper/privacy note shown below the label. */
  helper?: string;
  error?: string;
  /** Called with an object URL preview once a photo is selected. */
  onChange: (file: File | null, previewUrl: string | null) => void;
}

/**
 * PhotoUpload — DESIGN.md §5 ID Photo Capture / Upload.
 * Used for both the government-ID photo and (at onboarding) the visitor's
 * canonical profile photo — same component, same states.
 */
export function PhotoUpload({ label, helper, error, onChange }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const cameraInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const hasError = Boolean(error);

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const url = URL.createObjectURL(file);
    // Simulated processing delay so the uploading state is visible/testable.
    window.setTimeout(() => {
      setUploading(false);
      setPreview(url);
      onChange(file, url);
    }, 400);
  }

  function handleRetake() {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    onChange(null, null);
    if (cameraInput.current) cameraInput.current.value = "";
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>{label}</span>
      {helper && <p className={styles.helper}>{helper}</p>}

      {preview ? (
        <div className={styles.previewRow}>
          {/* eslint-disable-next-line @next/next/no-img-element -- local object URL, not an optimizable remote asset */}
          <img src={preview} alt="Uploaded photo preview" className={styles.preview} />
          <Button
            variant="secondary"
            icon={<RotateCcw size={20} />}
            onClick={handleRetake}
          >
            Retake
          </Button>
        </div>
      ) : (
        <div
          className={`${styles.zone} ${hasError ? styles.zoneError : ""} ${
            uploading ? styles.zoneUploading : ""
          }`}
        >
          {uploading ? (
            <span className={styles.zoneText}>Processing photo…</span>
          ) : (
            <>
              <button
                type="button"
                className={styles.affordance}
                onClick={() => cameraInput.current?.click()}
              >
                <Camera size={20} aria-hidden="true" />
                Take photo
              </button>
              <span className={styles.divider}>or</span>
              <button
                type="button"
                className={styles.affordance}
                onClick={() => fileInput.current?.click()}
              >
                <Upload size={20} aria-hidden="true" />
                Upload a file
              </button>
            </>
          )}

          <input
            ref={cameraInput}
            type="file"
            accept="image/*"
            capture="user"
            className={styles.hiddenInput}
            onChange={handleFile}
            aria-hidden="true"
            tabIndex={-1}
          />
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className={styles.hiddenInput}
            onChange={handleFile}
            aria-hidden="true"
            tabIndex={-1}
          />
        </div>
      )}

      {hasError && <InlineError>{error}</InlineError>}
    </div>
  );
}
