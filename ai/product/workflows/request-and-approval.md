# Workflow: Request & Approval

The core flow of the product: a Visitor requests entry, an Approving Officer decides, and a permit is issued or the request is closed as rejected.

## Actors

- **Visitor** — initiates the request.
- **Approving Officer** — reviews and decides.
- *(Facility Admin has read-only oversight of this flow but does not act in it — see [`facility-admin.md`](../roles/facility-admin.md).)*

## Steps

1. **Visitor logs in via OTP** — see [`onboarding.md`](onboarding.md) for the first-run phone/OTP/profile flow. Returning visitors just verify OTP.
2. **Visitor starts a new request.** Selects the office to visit, states a reason, and picks a requested date/time window.
3. **Identity is already on file.** The visitor's name and photo, captured once during onboarding, are pulled in automatically — no re-upload per request. The review step (4) shows this on-file photo for confirmation; a visitor can only change it by updating their profile, not per-request.
4. **Visitor reviews and submits.** Sees a summary of everything entered before final submission — nothing is submitted without explicit confirmation.
5. **Request enters the Approving Officer's queue**, sorted by requested visit urgency.
6. **Officer opens the request**, reviews identity, reason, and window, and either:
   - **Approves** → a single-visit, time-boxed permit is generated and becomes visible to the Visitor immediately.
   - **Rejects** → a required reason is entered; the Visitor sees it and can resubmit a corrected request.
7. **Visitor is notified of the outcome** (approved with permit, or rejected with reason) and, if approved, can access their permit ahead of their visit.

## Screen states

- **Visitor:** login (OTP entry, or full onboarding on first run) → new request form → review & submit (shows on-file identity photo) → status (pending / approved / rejected) → permit view (once approved).
- **Approving Officer:** queue (list, sorted by urgency) → request detail (identity, reason, window, decide) → decision confirmation → my-decisions history.

## Edge cases

- **Incomplete submission** (missing reason): request cannot be submitted; Visitor is shown exactly which field is missing before submission, not after.
- **No profile photo on file** (shouldn't happen post-onboarding, but if it does): the visitor is routed to complete their profile before the request can be submitted, rather than the request silently going out without identity.
- **Officer takes no action within a reasonable window:** request should surface as aging/overdue in the queue rather than silently sitting — exact SLA is a policy detail for Facility Admin to configure, but the state must be visible.
- **Resubmission after rejection:** treated as a new request but flagged to the officer as a resubmission of a prior rejected one, so context isn't lost.
- **Requested visit window has already passed by the time it's reviewed:** officer cannot approve into the past; must reject with reason so the Visitor submits a new window.
- **Visitor requests multiple visits/offices:** each is a separate, independent request — permits are never bundled.
