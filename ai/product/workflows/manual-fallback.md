# Workflow: Manual Fallback

What Gate Security does when the digital verification system (network, server, or device) is unreachable and permits can't be scanned or looked up normally.

## Actors

- **Gate Security** — performs manual verification.
- **Visitor** — presents whatever proof of permit they have.
- **Facility Admin** — reconciles fallback activity once the system is back online.

## Steps

1. **Gate Security detects the system is unreachable** (scan/lookup fails or times out) and switches to fallback mode.
2. **Visitor presents their permit visually** — the permit screen/confirmation on their phone (or a printed copy, if the visitor has one), showing name, ID photo, office, and visit window, all of which are visible without needing a live lookup.
3. **Gate Security performs a manual visual check:** does the photo match the visitor, is the office correct, is today's date within the stated window.
4. **Gate Security records the entry manually** (a fallback log — paper or an offline-capable local note) with visitor name, permit reference, and time, to be reconciled later.
5. **Gate Security admits or denies** based on the manual check, using the same judgment standard as the normal flow: no visual match or no evident valid window means deny.
6. **Once the system is back online**, Facility Admin reconciles the fallback log against the system's records — cross-checking that each manually admitted visitor did in fact hold an approved permit, and flagging any discrepancy.

## Screen states

- **Gate Security:** no dedicated fallback screen is assumed — this workflow is designed to work even with the app unreachable, so the "screen" is whatever the Visitor can show from a prior state (their permit view, cached or screenshotted) plus a simple offline log Gate Security keeps.
- **Facility Admin:** reconciliation view — fallback log entries vs. system permit records, with discrepancies flagged for follow-up.

## Edge cases

- **Visitor has no offline-accessible proof at all** (no screenshot, no printout, phone dead): Gate Security cannot verify and must deny or escalate to office staff for manual identity confirmation outside this system's scope — never admit purely on a verbal claim.
- **System comes back online mid-queue:** Gate Security should switch back to normal verification as soon as it's available; fallback is a temporary degradation, not a preferred path.
- **Reconciliation finds a fallback-admitted visitor with no matching approved permit:** logged as an incident for Facility Admin to review — this is expected to be rare and always investigated, never silently dropped.
- **Reconciliation finds a permit that was valid but never used** (visitor didn't show up): no action needed beyond the permit naturally expiring per its time-boxed window.
