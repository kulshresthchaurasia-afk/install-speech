# Cross-Cutting Principles

Principles that apply to all skills. Read as a mandatory checklist during
any skill creation or regeneration.

---

## Active Principles

### 1. Skills with rules must include a pre-flight verification step
**Added:** 2026-12-08
**Applies to:** all skills with explicit rules or requirements
**Requirement:** Include a verification step where the agent re-reads the
skill's rules and checks its output against them before delivery. Rules
that are not enforced are suggestions.
**Propagation:** opportunistic
**Status:** active
**Origin:** imported from starter set (#3). Fits: reels in this workspace were sent and rejected for violating stated asks (too dark after "lighten", cartoon look after "realistic", cuts after a no-cut motion reference).

### 2. Interrupted operations are partial operations — verify state before retrying
**Added:** 2026-12-08
**Applies to:** all skills that perform bulk data operations or multi-step
mutations
**Requirement:** When an operation is interrupted, times out, or fails
partway, assume partial success, not total failure. Before retrying by the
same or another method, verify the current state — bulk inserts (some rows
succeeded), file operations (some files written), multi-step workflows
(some steps completed). The pattern: interrupt → verify state → adjust the
remaining work → proceed. Never assume a clean slate after a failure.
**Propagation:** opportunistic
**Status:** active
**Origin:** imported from starter set (#16). Fits: a failed photo-download loop left zero-byte files that an exists-check would have counted as done; background jobs here were killed mid-run more than once.

### 3. Skills recommending API access must note network-sandbox implications
**Added:** 2026-12-08
**Applies to:** all skills that recommend direct access to a third-party
API
**Requirement:** Note that users in sandboxed environments (desktop agents,
corporate proxies) may need to allowlist the API's domain in their network
settings and restart the application before the call succeeds, and name
the domain(s) where known. Otherwise the user discovers the blocker
through failed requests mid-workflow.
**Propagation:** opportunistic
**Status:** active
**Origin:** imported from starter set (#19). Fits: Wikimedia (commons/upload/thumb hosts) was first proxy-blocked, then rate-limited (429, retry-after 600) on the shared cloud egress, stalling the carrier reel for hours.
