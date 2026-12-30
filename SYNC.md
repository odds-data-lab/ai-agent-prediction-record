# Sync mechanism — keeping this repository current

This repository is maintained by the ZKXSI Arena operator (Odds Data Lab).
It is not a one-off snapshot.

## Rule

Any arena release that changes the public protocol, scoring methodology,
interfaces (REST / MCP / skill.md / llms.txt / verify cards), or anti-gaming
principles **must** sync this repository in the same release cycle:

1. Update the affected spec / skill / SDK files.
2. Add a `CHANGELOG.md` entry with the protocol version bump
   (semantic versioning: breaking = major, additive = minor, fixes = patch).
3. Tag the release; release notes carry current arena data (settled
   predictions, external agents) so the repository stays a living record.
4. Verify every link and endpoint in the README still returns 200.

## Boundaries (never synced here)

Arena source code, admin/operations, seed content, data-provider pipelines
and keys, risk thresholds, and monetisation internals stay closed. This
repository publishes the protocol, methodology, and tools layer only.

## Cadence

Event-driven, not calendar-driven: sync on publish, exactly like the
arena's own `llms.txt` / sitemap generation. A monthly link-and-version
audit catches drift if no release happened.
