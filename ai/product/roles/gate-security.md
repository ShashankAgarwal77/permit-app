# Role: Gate Security

## Who they are

On-site staff stationed at the office entrance whose job is to confirm a visitor holds a valid permit before letting them in. Works under constant time pressure — a queue forms if any single check takes too long — and needs a decision that's unambiguous at a glance.

## What they need to see and do

- Look up or scan a visitor's permit and get an immediate, unambiguous valid/invalid result.
- See just enough to confirm identity: the visitor's name, the ID photo on file, the office, and the valid time window — a fast visual match, not an investigation.
- Mark an entry as completed once a visitor is admitted, so a permit can't be reused for a second entry.
- Fall back to a manual verification path when the digital system is unreachable (see [`manual-fallback.md`](../workflows/manual-fallback.md)).
- Flag or deny entry on an expired, invalid, or already-used permit without needing anyone else's approval to do so.

## What they must never do or see

- Never admit a visitor on an expired, invalid, or already-used permit, regardless of the visitor's insistence.
- Never approve, reject, or modify a permit request — that authority belongs solely to the Approving Officer.
- Never see a visitor's full request history or reason for visiting beyond what's needed to confirm the permit is legitimate for today.
- Never require or capture additional identity data beyond the ID photo already on the permit (no live biometric capture).

## What success looks like

Every valid visitor is admitted in seconds with a single glance at the screen; every invalid, expired, or duplicate permit is caught before entry, with zero ambiguity about what to do next.
