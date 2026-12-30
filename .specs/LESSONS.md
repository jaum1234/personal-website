# LESSONS - auto-maintained by scripts/lessons.py

> Machine-owned. Do NOT hand-edit. Changes are overwritten on the next `lessons.py` write.
> Canonical state lives in `.specs/lessons.json`. Edit lessons only via the script.
> promote_threshold=2 distinct features · window_days=45 · quarantine_threshold=2

## Confirmed (load these at Plan/Checks)

Corroborated across multiple features. Safe to apply as guidance.

_none_

## Candidates (under observation - do NOT load as guidance yet)

Seen once or not yet corroborated. Tracked, not trusted.

### L-001 - Assert the complete command result, not one token that appears in it.
- signal: `weak_test` · recurrence: 1 feature(s) · scope: `terminal` · harmful: 0
- features: mobile-web-only
- evidence: C5 (terminal)
- last seen: 2026-12-30T01:11:10Z

### L-002 - Assert translated user-facing content, not only language state or control visibility.
- signal: `weak_test` · recurrence: 1 feature(s) · scope: `terminal` · harmful: 0
- features: mobile-web-only
- evidence: C6 (terminal)
- last seen: 2026-12-30T01:11:12Z

## Quarantined (failed when applied - ignore)

A confirmed lesson that recurred alongside failure. Kept for the maintainer to review.

_none_
