const STORAGE_KEY = "entry-permit-profile";

export interface Profile {
  name: string;
  /** Data URL — the onboarding photo persisted so it can be reused as-is. */
  photoDataUrl: string;
}

/**
 * Demo persistence only — a real backend would store the profile server-side.
 * localStorage stands in for "identity captured once at onboarding, reused
 * everywhere" (see ai/product/workflows/onboarding.md).
 */
export function getProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

/**
 * Sign-out: clears the local identity only. Submitted requests are left
 * alone — a real backend would keep them tied to the account, not the
 * local session.
 */
export function clearProfile(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
