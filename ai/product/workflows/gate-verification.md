# Workflow: Gate Verification

The point-of-entry check: a Visitor presents an already-approved permit, and Gate Security confirms it's valid before admitting them.

## Actors

- **Visitor** — presents their permit.
- **Gate Security** — verifies and admits or denies.

## Steps

1. **Visitor arrives at the gate** and presents their permit (e.g. a QR code or lookup code shown on their phone).
2. **Gate Security scans or looks up the permit.**
3. **System returns an immediate result:**
   - **Valid** — permit is for today, within its time window, for this office, and hasn't been used yet. Visitor's name and ID photo are shown alongside the result for a fast visual match.
   - **Invalid** — expired, wrong office, wrong date/window, or already used. Reason is shown plainly (e.g. "Expired 2 hours ago", "Already used today").
4. **Gate Security makes the call:**
   - Valid + photo matches → admit, mark permit as used (single-use enforced from this moment).
   - Invalid, or photo doesn't match → deny entry; Visitor is directed back to the request flow if they need a new permit.
5. **If the digital system is unreachable at this step**, Gate Security switches to [`manual-fallback.md`](manual-fallback.md).

## Screen states

- **Gate Security:** scan/lookup entry → result screen (valid: green state with name + photo + admit action; invalid: reason + deny action) → confirmation of admit/deny logged.

## Edge cases

- **Permit already used (attempted re-entry):** shown as invalid with the specific reason "already used," not a generic invalid state — this is a single-visit system, re-entry on the same permit is expected to be denied, not a bug.
- **Photo doesn't visually match the visitor presenting it:** Gate Security can deny even if the system reports the permit as technically valid — the human check is the final authority on identity match.
- **Permit valid but visitor arrives outside today's specific window (e.g. early):** shown as invalid with the specific reason and the valid window stated, so Gate Security can inform the visitor when to return.
- **Network drops mid-verification:** falls back to [`manual-fallback.md`](manual-fallback.md) rather than blocking the queue indefinitely.
- **Visitor has no way to present the permit** (dead phone, lost access): out of scope for this flow — routed to manual fallback or office staff assistance, not solved by gate verification itself.
