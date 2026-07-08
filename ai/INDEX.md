# AI Context Layer — Index

Read this file first. It maps everything an agent needs to understand who this product is for and how it works, before touching code or design.

Root context lives alongside this folder: [`PRODUCT.md`](../PRODUCT.md) (strategy: users, purpose, principles) and [`DESIGN.md`](../DESIGN.md) (visual system: tokens, typography, components). This folder is the layer between them and the code — the people, their jobs, and the flows they move through.

## The four roles

Entry Permit has exactly four roles. Every screen, permission check, and workflow step belongs to one (or more) of these:

| Role | One-line | File |
|---|---|---|
| **Visitor** | Requests, tracks, and presents an entry permit. | [`product/roles/visitor.md`](product/roles/visitor.md) |
| **Approving Officer** | Reviews and approves/rejects permit requests. | [`product/roles/approving-officer.md`](product/roles/approving-officer.md) |
| **Gate Security** | Verifies a permit is valid at the point of entry. | [`product/roles/gate-security.md`](product/roles/gate-security.md) |
| **Facility Admin** | Configures the system and audits activity across it. | [`product/roles/facility-admin.md`](product/roles/facility-admin.md) |

## Jobs-to-be-done

One file per role, 3–5 jobs each, strict JTBD format ("When [situation], I want to [motivation], so I can [expected outcome]."). These are the ground truth for "why does this screen exist" — every screen should trace back to at least one job.

- [`product/jobs/visitor.md`](product/jobs/visitor.md)
- [`product/jobs/approving-officer.md`](product/jobs/approving-officer.md)
- [`product/jobs/gate-security.md`](product/jobs/gate-security.md)
- [`product/jobs/facility-admin.md`](product/jobs/facility-admin.md)

## Workflows

The flows the whole product is built around. Each file covers actors, step-by-step, screen states, and edge cases.

- [`product/workflows/onboarding.md`](product/workflows/onboarding.md) — First-run flow shared by all three roles: phone entry, OTP verify, then full name + profile photo, before landing on the role's home screen.
- [`product/workflows/request-and-approval.md`](product/workflows/request-and-approval.md) — Visitor requests a permit; Approving Officer reviews it; a permit is issued or the request is rejected.
- [`product/workflows/gate-verification.md`](product/workflows/gate-verification.md) — Visitor presents a permit at the gate; Gate Security verifies it and admits or denies entry.
- [`product/workflows/manual-fallback.md`](product/workflows/manual-fallback.md) — What Gate Security does when the digital verification system is unreachable.

## How to use this folder

- Building a screen? Find the role it serves, confirm which job(s) it satisfies, and find the workflow step it belongs to. Don't design a screen that doesn't map to any of the three.
- Unsure who can see or do something? Check that role's "must never" list before adding a permission or a UI affordance.
- Adding a new flow or role? Add a file in the matching subfolder and link it from this index — don't let INDEX.md go stale.

## Grounding facts (from the brief, not yet elsewhere)

A few domain rules recur across roles and workflows and are worth stating once, here, rather than repeating in every file:

- **Permits are single-visit and time-boxed.** A permit is valid for one visit within a defined window, not a standing pass.
- **Visitor login is OTP-based.** Demo OTP is `123456`; production would integrate real OTP delivery.
- **Identity is simulated from a government ID photo**, not a live biometric capture — Gate Security verifies against the submitted photo/ID, not a fingerprint or face scan.
- **Privacy rule:** never store or process real biometric or citizen-registry data. This follows a DigiYatra/DPDP-style model — simulate identity verification, don't integrate with real government ID systems in this build.
