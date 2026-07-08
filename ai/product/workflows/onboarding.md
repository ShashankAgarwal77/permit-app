# Workflow: Onboarding

The first-run flow every role goes through before reaching their home screen: verify a phone number, then complete a profile. Shared by all three roles — one mental model, no role-specific auth mechanism.

## Actors

- **Visitor**, **Approving Officer**, **Gate Security** — all three authenticate through this same flow. (Facility Admin is out of scope for this build.)

## Steps

1. **Enter phone number.** Plain phone input, no password. On submit, a one-time code is sent (simulated).
2. **Verify via OTP.** Enter the 6-digit code (demo value `123456`). Incorrect or expired codes show a plain-language error with a Resend option (30s cooldown).
3. **Complete profile.** Enter full name and capture/upload a profile photo.
4. **Land on role home.** Redirect to the role's home screen (Visitor → request list, Approving Officer → queue, Gate Security → scan screen).

## Screen states

- Phone entry: empty / focus / error (invalid format) / sending.
- OTP verify: empty / active / filled / verifying / error (incorrect/expired) / resend-disabled (cooldown) / resend-enabled.
- Profile: name empty/filled/error; photo empty/uploading/preview/error; submit disabled until both are valid.

## Edge cases

- **Wrong OTP entered:** shown as an error on all six boxes with a plain-language message; the visitor can retry immediately or resend a new code.
- **Resend spam:** Resend is disabled for 30 seconds after each send to prevent repeated requests.
- **Incomplete profile submission:** Continue stays blocked and both name and photo show their own inline error until fixed — no silent failure.
- **Returning user:** out of scope for this pass — this flow assumes first-run only; a "recognize returning phone number and skip to home" path is a follow-up, not handled here.

## Cross-workflow decision: the profile photo is canonical

The photo captured in Step 3 becomes the visitor's on-file identity photo. It is **reused automatically** at request time and by Gate Security at verification — it is not re-captured per request. This updates `request-and-approval.md`'s Step 3, which previously had the visitor upload a fresh ID photo with every request; that step now reads from the on-file onboarding photo instead. See [`request-and-approval.md`](request-and-approval.md).
