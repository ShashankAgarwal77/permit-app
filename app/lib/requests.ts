const STORAGE_KEY = "entry-permit-requests";

export type RequestStatus = "pending" | "approved" | "rejected";

export interface PermitRequest {
  id: string;
  office: string;
  reason: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: RequestStatus;
  rejectionReason?: string;
  identityName: string;
  identityPhotoDataUrl: string;
  createdAt: string; // ISO timestamp, stamped client-side at creation
}

export type NewRequestInput = Omit<
  PermitRequest,
  "id" | "status" | "createdAt" | "rejectionReason"
>;

/**
 * Demo persistence only — localStorage simulates the shared backend that
 * both the Visitor and (in a later pass) the Approving Officer would read
 * from. See ai/product/workflows/request-and-approval.md.
 */
export function getRequests(): PermitRequest[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as PermitRequest[];
  } catch {
    return [];
  }
}

export function getRequest(id: string): PermitRequest | undefined {
  return getRequests().find((r) => r.id === id);
}

export function addRequest(input: NewRequestInput): PermitRequest {
  const request: PermitRequest = {
    ...input,
    id: `EP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const all = getRequests();
  all.unshift(request);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return request;
}
